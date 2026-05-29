async function loadHistory() {

    const response = await fetch(
      'https://travel-booking-system-xkui.onrender.com/api/bookings'
    );
  
    const data = await response.json();
  
    const list = document.getElementById('historyList');
  
    data.forEach(item => {
      list.innerHTML += `
        <li class="list-group-item">
          ${item.name} - ${item.tripId} - ${item.seatNumber}
        </li>
      `;
    });
  }
  
  loadHistory();
  