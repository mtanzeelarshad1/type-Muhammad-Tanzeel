const bookingForm = document.getElementById('bookingForm');
const bookingsList = document.getElementById('bookingsList');
const emptyState = document.getElementById('emptyState');
const formMessage = document.getElementById('formMessage');
const filterYacht = document.getElementById('filterYacht');

// Fetch and display bookings
async function fetchBookings(filter = '') {
    try {
        const url = filter ? `/bookings?yacht=${encodeURIComponent(filter)}` : '/bookings';
        const response = await fetch(url);
        const bookings = await response.json();
        renderBookings(bookings);
    } catch (error) {
        console.error('Error fetching bookings:', error);
    }
}

function renderBookings(bookings) {
    bookingsList.innerHTML = '';

    if (bookings.length === 0) {
        emptyState.classList.remove('hidden');
    } else {
        emptyState.classList.add('hidden');
        bookings.forEach(booking => {
            const tr = document.createElement('tr');
            tr.className = 'border-b border-slate-50 hover:bg-slate-50 transition';

            // Format dates
            const start = new Date(booking.start_date).toLocaleDateString();
            const end = new Date(booking.end_date).toLocaleDateString();

            tr.innerHTML = `
                <td class="py-3 px-4 font-medium text-brand-dark">${booking.customer_name}</td>
                <td class="py-3 px-4">
                    <span class="bg-blue-100 text-blue-800 text-xs font-semibold px-2.5 py-0.5 rounded-full">${booking.yacht_name}</span>
                </td>
                <td class="py-3 px-4 text-slate-500">${start} -> ${end}</td>
                <td class="py-3 px-4 text-right font-medium text-green-600">$${booking.price.toLocaleString()}</td>
            `;
            bookingsList.appendChild(tr);
        });
    }
}

// Handle Form Submission
bookingForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    formMessage.classList.add('hidden');

    const data = {
        customer_name: document.getElementById('customer_name').value,
        yacht_name: document.getElementById('yacht_name').value,
        start_date: document.getElementById('start_date').value,
        end_date: document.getElementById('end_date').value,
        price: parseFloat(document.getElementById('price').value)
    };

    try {
        const response = await fetch('/bookings', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(data)
        });

        const result = await response.json();

        if (response.ok) {
            formMessage.textContent = 'Booking Confirmed!';
            formMessage.className = 'text-center text-sm mt-2 text-green-600 font-medium';
            formMessage.classList.remove('hidden');
            bookingForm.reset();
            fetchBookings(filterYacht.value); // Refresh list

            // Clear success message after 3 seconds
            setTimeout(() => formMessage.classList.add('hidden'), 3000);
        } else {
            formMessage.textContent = result.error || 'Failed to create booking';
            formMessage.className = 'text-center text-sm mt-2 text-red-500 font-medium';
            formMessage.classList.remove('hidden');
        }
    } catch (error) {
        console.error('Error:', error);
    }
});

// Handle Filter
let debounceTimer;
filterYacht.addEventListener('input', (e) => {
    clearTimeout(debounceTimer);
    debounceTimer = setTimeout(() => {
        fetchBookings(e.target.value);
    }, 300);
});

// Initial Load
fetchBookings();
