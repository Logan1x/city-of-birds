// Progressive enhancement for the bird diary carousel.
// Without this script the pages stack and are all readable.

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

    // Keep the page travelling the way it was asked to: forward reads
    // left-to-right, back mirrors it.
    stage.dataset.direction = target < previousIndex ? 'back' : 'forward';

    slides.forEach((slide, i) => {
      const active = i === index;
      slide.classList.toggle('is-active', active);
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
    if (liveStatus) liveStatus.textContent = `Bird ${index + 1} of ${slides.length}. ${nameOf(slides[index])}.`;

    window.setTimeout(() => slides[previousIndex]?.classList.remove('is-leaving'), 500);
  };

  nextButton.addEventListener('click', () => show(index + 1));
  prevButton.addEventListener('click', () => show(index - 1));
  dots.forEach((dot, i) => dot.addEventListener('click', () => show(i)));

  // Arrow keys work from page load. A listener on the carousel only fired once
  // focus had moved inside it, which meant clicking Next first.
  window.addEventListener('keydown', (event) => {
    if (event.altKey || event.ctrlKey || event.metaKey) return;
    const target = event.target as HTMLElement | null;
    if (target?.closest('input, textarea, select, [contenteditable="true"]')) return;
    if (event.key === 'ArrowRight') {
      event.preventDefault();
      show(index + 1);
    } else if (event.key === 'ArrowLeft') {
      event.preventDefault();
      show(index - 1);
    }
  });

  // Swipe: the page follows the finger while it moves, then either advances
  // or settles back. Vertical gestures are left to the browser to scroll.
  const DRAG_LIMIT = 48;
  const DRAG_RATIO = 0.35;
  const SWIPE_THRESHOLD = 50;
  let startX = 0;
  let startY = 0;
  let pointerId: number | null = null;
  let dragging = false;

  const setDrag = (value: number) => stage.style.setProperty('--drag', `${value}px`);
  const settle = () => {
    stage.classList.remove('is-dragging');
    setDrag(0);
  };

  stage.addEventListener('pointerdown', (event) => {
    if (event.pointerType === 'mouse' && event.button !== 0) return;
    startX = event.clientX;
    startY = event.clientY;
    pointerId = event.pointerId;
    dragging = false;
  });

  stage.addEventListener('pointermove', (event) => {
    if (pointerId === null || event.pointerId !== pointerId) return;
    const dx = event.clientX - startX;
    const dy = event.clientY - startY;
    if (!dragging) {
      // Let a vertical or barely-there gesture go, so taps and scrolling win.
      if (Math.abs(dx) < 6 || Math.abs(dx) <= Math.abs(dy)) return;
      dragging = true;
      stage.classList.add('is-dragging');
    }
    setDrag(Math.max(-DRAG_LIMIT, Math.min(DRAG_LIMIT, dx * DRAG_RATIO)));
  });

  stage.addEventListener('pointerup', (event) => {
    if (pointerId === null) return;
    const dx = event.clientX - startX;
    const dy = event.clientY - startY;
    pointerId = null;
    settle();
    if (dragging && Math.abs(dx) >= SWIPE_THRESHOLD && Math.abs(dx) > Math.abs(dy)) {
      show(index + (dx < 0 ? 1 : -1));
    }
    dragging = false;
  });

  stage.addEventListener('pointercancel', () => {
    pointerId = null;
    dragging = false;
    settle();
  });

  // Commit the hidden state first so the first page actually animates in.
  void stage.offsetHeight;
  show(0);
}
