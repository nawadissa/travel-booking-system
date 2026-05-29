async function dashboard() {

    const response = await fetch(
      'https://travel-booking-system-xkui.onrender.com/api/admin/dashboard'
    );
  
    const data = await response.json();
  
    document.getElementById('trips').innerText = data.totalTrips;
    document.getElementById('bookings').innerText = data.totalBookings;
  }
  
  dashboard();
  
  
  