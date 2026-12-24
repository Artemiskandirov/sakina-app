// On wide screens one phone stays in place and lives through the day while the text goes by.
(() => {
  const day = document.querySelector('.day'), stage = day.querySelector('.stage');
  const steps = [...day.querySelectorAll('.hero, .step')];
  const phone = stage.querySelector('.phone'), sun = stage.querySelector('.sun'), moon = stage.querySelector('.moon');
  const wide = matchMedia('(min-width: 900px)');
  let shots = [], current = -1, waiting = false;
  document.documentElement.classList.add('js');

  function fill() {
    if (shots.length || !wide.matches) return;
    shots = [...day.querySelectorAll('.step .phone img')].map((img, i) => {
      if (!i) return phone.querySelector('img');  // The first one is in the page already.
      const copy = new Image();
      copy.alt = img.alt;
      copy.src = img.src;
      phone.append(copy);
      return copy;
    });
  }
  // Both go round the phone, so they are always beside it, never under the text.
  function orbit(el, angle, shown) {
    const w = phone.offsetWidth / 2 + 34, h = phone.offsetHeight / 2 - 10, a = angle * Math.PI / 180;
    el.style.transform = `translate(${Math.cos(a) * w}px, ${-Math.sin(a) * h}px)`;
    el.style.opacity = shown;
  }
  function draw() {
    waiting = false;
    if (!wide.matches) return;
    fill();
    const middle = innerHeight / 2;
    const at = steps.findIndex(s => s.getBoundingClientRect().bottom > middle);
    const shot = Math.max(0, (at < 0 ? steps.length : at) - 1);
    if (shot !== current) {
      current = shot;
      shots.forEach((img, i) => { img.classList.toggle('on', i === shot); img.setAttribute('aria-hidden', i !== shot); });
    }
    const box = day.getBoundingClientRect();
    const p = Math.min(1, Math.max(0, -box.top / (box.height - innerHeight)));
    orbit(sun, 212 - p / .8 * 244, Math.min(1, Math.max(0, (.84 - p) / .06)));
    orbit(moon, 205 - (p - .8) / .2 * 62, Math.min(1, Math.max(0, (p - .82) / .06)));
  }
  const ask = () => { if (!waiting) { waiting = true; requestAnimationFrame(draw); } };
  addEventListener('scroll', ask, { passive: true });
  addEventListener('resize', ask);
  draw();
})();
