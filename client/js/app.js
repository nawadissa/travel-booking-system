console.log('Application Travel Booking chargée');

// Animation simple du bouton réservation
const reserveBtn = document.querySelector('.btn-primary');

if (reserveBtn) {
  reserveBtn.addEventListener('mouseover', () => {
    reserveBtn.style.transform = 'scale(1.05)';
    reserveBtn.style.transition = '0.3s';
  });

  reserveBtn.addEventListener('mouseout', () => {
    reserveBtn.style.transform = 'scale(1)';
  });
}
