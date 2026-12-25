document.querySelectorAll('.feature__details').forEach((details) => {
  details.addEventListener('toggle', () => {
    if (details.open) details.scrollIntoView({ block: 'nearest' });
  });
});
