const seats = document.querySelectorAll('.seat');

seats.forEach((seat) => {

  seat.addEventListener('click', async () => {

    localStorage.setItem('seat', seat.innerText);

    const bookingData = {
      name: localStorage.getItem('name'),
      email: localStorage.getItem('email'),
      tripId: localStorage.getItem('trip'),
      seatNumber: seat.innerText
    };

    try {

      await fetch(
        'https://travel-booking-system-xkui.onrender.com/api/bookings',
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify(bookingData)
        }
      );

    } catch (error) {

      console.log(error);

    }

    // redirection même si erreur serveur
    window.location.href = 'confirmation.html';

  });

});
