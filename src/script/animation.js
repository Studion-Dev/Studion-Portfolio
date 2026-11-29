// src/script/animation.js

const animateCounter = (el) => {
  const target = parseFloat(el.getAttribute('data-target') || '0');
  const duration = 2000;
  let startTime = null;

  const step = (currentTime) => {
    if (!startTime) startTime = currentTime;
    const progress = Math.min((currentTime - startTime) / duration, 1);

    const easeOut = 1 - Math.pow(1 - progress, 3);
    const currentVal = easeOut * target;

    if (target % 1 !== 0) {
      el.innerText = currentVal.toFixed(1);
    } else if (target >= 10000) {
      el.innerText = Math.floor(currentVal / 1000).toString();
    } else {
      el.innerText = Math.floor(currentVal).toString();
    }

    if (progress < 1) {
      requestAnimationFrame(step);
    } else {
      el.innerText =
        target >= 10000 ? (target / 1000).toString() : target.toString();
    }
  };

  requestAnimationFrame(step);
};

let masterObserver = null;
const observedTargets = new WeakSet();

const getObserver = () => {
  if (masterObserver) return masterObserver;

  masterObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;

        const targetEl = entry.target;

        if (
          targetEl.matches(
            '.reveal, .reveal-left, .reveal-right, .reveal-scale'
          )
        ) {
          targetEl.classList.add('active');
        }

        const counters = targetEl.querySelectorAll('.counter');

        if (targetEl.classList.contains('counter')) {
          if (!targetEl.classList.contains('counted')) {
            animateCounter(targetEl);
            targetEl.classList.add('counted');
          }
        } else if (counters.length > 0) {
          counters.forEach((counter) => {
            if (!counter.classList.contains('counted')) {
              animateCounter(counter);
              counter.classList.add('counted');
            }
          });
        }

        observer.unobserve(targetEl);
      });
    },
    {
      root: null,
      rootMargin: '0px 0px -120px 0px',
      threshold: 0.15,
    }
  );

  return masterObserver;
};

export const initScrollAnimations = () => {
  const observer = getObserver();

  const targets = document.querySelectorAll(
    '.reveal:not(.hero-reveal), .reveal-left:not(.hero-reveal), .reveal-right:not(.hero-reveal), .reveal-scale:not(.hero-reveal), .counter'
  );

  targets.forEach((target) => {
    if (observedTargets.has(target)) return;
    observedTargets.add(target);

    if (target.classList.contains('active')) return;
    observer.observe(target);
  });
};

if (typeof window !== 'undefined') {
  const start = () => initScrollAnimations();

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', start, { once: true });
  } else {
    start();
  }

  document.addEventListener('astro:page-load', start);
}
