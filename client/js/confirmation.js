document.addEventListener('DOMContentLoaded', () => {

    const bookingInfo = document.getElementById('bookingInfo');
  
    const name = localStorage.getItem('name');
    const email = localStorage.getItem('email');
    const trip = localStorage.getItem('trip');
    const seat = localStorage.getItem('seat');
  
    if (bookingInfo) {
      bookingInfo.innerHTML = `
        <div class="card p-4 shadow">
          <h3 class="text-success">
            Réservation confirmée
          </h3>
  
          <hr>
  
          <p><strong>Nom :</strong> ${name}</p>
  
          <p><strong>Email :</strong> ${email}</p>
  
          <p><strong>Trajet :</strong> ${trip}</p>
  
          <p><strong>Siège :</strong> ${seat}</p>
        </div>
      `;
    }
  });
  