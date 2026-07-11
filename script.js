window.addEventListener('DOMContentLoaded', () => {
  const currentDate = document.getElementById('currentDate');
  const date = new Date();
  const formatted = date.toLocaleDateString('en-US', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });
  if (currentDate) {
    currentDate.textContent = formatted;
  }

  const alertButton = document.getElementById('alertButton');
  if (alertButton) {
    alertButton.addEventListener('click', () => {
      alert('Buddy, Daily News has just updated the top stories.');
    });
  }
});
