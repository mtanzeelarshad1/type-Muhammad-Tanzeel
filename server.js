const express = require('express');
const sqlite3 = require('sqlite3').verbose();
const path = require('path');
const app = express();
const port = 3000;

// Middleware
app.use(express.json());
app.use(express.static('public'));

// Database Setup
const db = new sqlite3.Database('./bookings.db', (err) => {
    if (err) {
        console.error('Error opening database', err.message);
    } else {
        console.log('Connected to the SQLite database.');
        db.run(`CREATE TABLE IF NOT EXISTS bookings (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            customer_name TEXT,
            yacht_name TEXT,
            start_date TEXT,
            end_date TEXT,
            price REAL
        )`);
    }
});

// Routes

// GET /bookings
app.get('/bookings', (req, res) => {
    const { yacht } = req.query;
    let sql = 'SELECT * FROM bookings';
    const params = [];

    if (yacht) {
        sql += ' WHERE yacht_name LIKE ?';
        params.push(`%${yacht}%`);
    }

    db.all(sql, params, (err, rows) => {
        if (err) {
            res.status(500).json({ error: err.message });
            return;
        }
        res.json(rows);
    });
});

// POST /bookings
app.post('/bookings', (req, res) => {
    const { customer_name, yacht_name, start_date, end_date, price } = req.body;

    // Basic Validation
    if (!customer_name || !yacht_name || !start_date || !end_date || !price) {
        return res.status(400).json({ error: "All fields are required" });
    }

    if (new Date(end_date) <= new Date(start_date)) {
        return res.status(400).json({ error: "End date must be after start date" });
    }

    const sql = `INSERT INTO bookings (customer_name, yacht_name, start_date, end_date, price) VALUES (?, ?, ?, ?, ?)`;
    const params = [customer_name, yacht_name, start_date, end_date, price];

    db.run(sql, params, function (err) {
        if (err) {
            res.status(400).json({ error: err.message });
            return;
        }
        res.json({
            message: "Booking created",
            data: { id: this.lastID, ...req.body }
        });
    });
});

app.listen(port, () => {
    console.log(`Server running at http://localhost:${port}`);
});
