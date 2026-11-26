// Progressive enhancement for the folded bird diary carousel.
// Without this script the pages stack and are all readable, fully unfolded.

const slides = Array.from(document.querySelectorAll<HTMLElement>('.diary-slide'));
const carousel = document.querySelector<HTMLElement>('.carousel');
const stage = document.querySelector<HTMLElement>('#diary-stage');
const nextButton = document.querySelector<HTMLButtonElement>('[data-next]');
const prevButton = document.querySelector<HTMLButtonElement>('[data-prev]');
const nextLabel = document.querySelector<HTMLElement>('[data-next-label]');
const liveStatus = document.querySelector<HTMLElement>('#diary-status');
const dots = Array.from(document.querySelectorAll<HTMLButtonElement>('[data-go]'));

if (slides.length && carousel && stage && nextButton && prevButton) {
  document.body.classList.add('js-enabled');

  let index = 0;
  let ready = false;

  const nameOf = (slide: HTMLElement) => slide.querySelector('h2')?.textContent?.trim() ?? 'bird';

  const show = (target: number) => {
    const nextIndex = ((target % slides.length) + slides.length) % slides.length;
    if (ready && nextIndex === index) return;
    const previousIndex = index;
    index = nextIndex;
    ready = true;

    slides.forEach((slide, i) => {
      const active = i === index;
      slide.classList.toggle('is-active', active);
      slide.classList.toggle('is-unfolded', active);
      slide.classList.toggle('is-leaving', i === previousIndex && !active);
      if (active) {
        slide.removeAttribute('inert');
        slide.removeAttribute('aria-hidden');
      } else {
        slide.setAttribute('inert', '');
        slide.setAttribute('aria-hidden', 'true');
      }
    });

    dots.forEach((dot, i) => dot.setAttribute('aria-current', String(i === index)));
    if (nextLabel) nextLabel.textContent = index === slides.length - 1 ? 'First bird' : 'Next bird';
    if (liveStatus) liveStatus.textContent = `Page ${index + 1} of ${slides.length}. ${nameOf(slides[index])}.`;

    window.setTimeout(() => slides[previousIndex]?.classList.remove('is-leaving'), 800);
  };

  nextButton.addEventListener('click', () => show(index + 1));
  prevButton.addEventListener('click', () => show(index - 1));
  dots.forEach((dot, i) => dot.addEventListener('click', () => show(i)));

  carousel.addEventListener('keydown', (event) => {
    if (event.key === 'ArrowRight') {
      event.preventDefault();
      show(index + 1);
    } else if (event.key === 'ArrowLeft') {
      event.preventDefault();
      show(index - 1);
    }
  });

  let startX = 0;
  let startY = 0;
  let tracking = false;
  stage.addEventListener('pointerdown', (event) => {
    if (event.pointerType === 'mouse' && event.button !== 0) return;
    startX = event.clientX;
    startY = event.clientY;
    tracking = true;
  });
  stage.addEventListener('pointerup', (event) => {
    if (!tracking) return;
    tracking = false;
    const dx = event.clientX - startX;
    const dy = event.clientY - startY;
    if (Math.abs(dx) < 50 || Math.abs(dx) < Math.abs(dy)) return;
    show(index + (dx < 0 ? 1 : -1));
  });
  stage.addEventListener('pointercancel', () => { tracking = false; });

  // Give the browser a frame with the pages folded, then open the first one.
  show(0);
}
