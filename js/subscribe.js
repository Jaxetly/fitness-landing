const subscribeForm = document.querySelector('.subscribe__form');
const subscribeStatus = document.querySelector('.subscribe__status');

subscribeForm.addEventListener('submit', (event) => {
  event.preventDefault();
  subscribeStatus.textContent = 'Demo only. Your email was not sent.';
});

subscribeForm.addEventListener('input', () => {
  subscribeStatus.textContent = '';
});

subscribeForm.querySelector('button').disabled = false;
