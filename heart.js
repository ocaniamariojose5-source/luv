// Optional JS control (speed change on click)
const heart = document.querySelector('.heart');

heart.addEventListener('click', () => {
  heart.style.animationDuration =
    heart.style.animationDuration === '0.5s' ? '1s' : '0.5s';
});
