const seats = document.querySelectorAll('.seat');

seats.forEach(seat => {
  seat.addEventListener('click', async () => {

    const bookingData = {
      name: localStorage.getItem('name'),
      email: localStorage.getItem('email'),
      tripId: localStorage.getItem('trip'),
      seatNumber: seat.innerText
    };

    await fetch('https://your-render-api.onrender.com/api/bookings', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(bookingData)
    });

    window.location.href = 'confirmation.html';
  });
});

