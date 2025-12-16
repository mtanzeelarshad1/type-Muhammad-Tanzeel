# Mini Booking App

## 🚀 Setup Instructions

### Prerequisites
- Node.js (v14+) OR Docker

### Running with Docker (Recommended)
1. Navigate to this folder:
   ```bash
   cd IMPLEMENTATION
   ```
2. Build and run:
   ```bash
   docker-compose up --build
   ```
3. Access the app at `http://localhost:3000`.

### Running with Node.js
1. Navigate to this folder:
   ```bash
   cd IMPLEMENTATION
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the server:
   ```bash
   node server.js
   ```
4. Access the app at `http://localhost:3000`.

## 📂 Features
- **View Bookings**: See a list of all yacht reservations.
- **Add Booking**: Create a new reservation with validation.
- **Filter**: Real-time filtering by Yacht Name.
- **Persistence**: Uses SQLite (`bookings.db`) to store data.
