async function dashboard() {

    const response = await fetch(
      'https://your-render-api.onrender.com/api/admin/dashboard'
    );
  
    const data = await response.json();
  
    document.getElementById('trips').innerText = data.totalTrips;
    document.getElementById('bookings').innerText = data.totalBookings;
  }
  
  dashboard();
  
  
  