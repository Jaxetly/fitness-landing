const joinDialog = document.querySelector('#join');
const joinForm = joinDialog.querySelector('form');
const joinResult = joinDialog.querySelector('.join__result');
const doneButton = joinResult.querySelector('button');

document.querySelectorAll('[aria-controls="join"]').forEach((button) => {
  button.disabled = false;
  button.addEventListener('click', () => {
    const panel = button.closest('[popover]');
    if (panel) {
      panel.hidePopover();
      document.querySelector('[popovertarget="menu"]').focus({ preventScroll: true });
    }
    joinDialog.showModal();
  });
});

joinDialog.querySelector('.join__close').addEventListener('click', () => joinDialog.close());
doneButton.addEventListener('click', () => joinDialog.close());
joinDialog.addEventListener('click', (event) => {
  if (event.target === joinDialog) joinDialog.close();
});

joinForm.addEventListener('submit', (event) => {
  event.preventDefault();
  joinForm.hidden = true;
  joinResult.hidden = false;
  doneButton.focus();
});

joinDialog.addEventListener('close', () => {
  joinForm.reset();
  joinForm.hidden = false;
  joinResult.hidden = true;
});
