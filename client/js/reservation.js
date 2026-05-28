document.getElementById('bookingForm')
.addEventListener('submit', function(e) {
  e.preventDefault();

  localStorage.setItem('name', document.getElementById('name').value);
  localStorage.setItem('email', document.getElementById('email').value);
  localStorage.setItem('trip', document.getElementById('trip').value);

  window.location.href = 'seats.html';
});


