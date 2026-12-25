const trainers = document.querySelector('.instructors__list');
const trainerControls = document.querySelector('.instructors__controls');
const trainerStatus = trainerControls.querySelector('[role="status"]');
const narrowScreen = window.matchMedia('(width < 48em)');
let targetIndex = null;

function resetTarget() {
  targetIndex = null;
}

trainers.addEventListener('scrollend', resetTarget);
trainers.addEventListener('pointerdown', resetTarget);
window.addEventListener('resize', resetTarget);

function moveTrainers(step) {
  const items = trainers.children;
  const spacing = items[1].offsetLeft - items[0].offsetLeft;
  let index = 0;

  if (narrowScreen.matches) {
    const distance = trainers.scrollWidth - trainers.clientWidth;
    const last = Math.round(distance / spacing);
    // При повторном нажатии до конца прокрутки отсчитываем от её цели.
    const current = targetIndex ?? Math.round(trainers.scrollLeft / distance * last);
    index = (current + step + last + 1) % (last + 1);
    targetIndex = index;
    trainers.scrollTo({ left: distance * index / last });
  } else {
    // Когда видны все три портрета, переносим крайний в другой конец ряда.
    if (step > 0) trainers.append(trainers.firstElementChild);
    else trainers.prepend(trainers.lastElementChild);

    if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      for (const item of items) {
        item.animate(
          [{ transform: `translateX(${step * spacing}px)` }, { transform: 'translateX(0)' }],
          { duration: 300, easing: 'ease-out' }
        );
      }
    }
  }

  trainerStatus.textContent = items[index].querySelector('h3').textContent;
}

trainerControls.hidden = false;
trainerControls.querySelectorAll('button').forEach((button) => {
  button.addEventListener('click', () => moveTrainers(Number(button.dataset.step)));
});
