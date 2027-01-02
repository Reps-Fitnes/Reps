// Official links open in a new tab. Every link also works without this script.
document.querySelectorAll('[data-link]').forEach(a => { a.target = '_blank'; a.rel = 'noopener noreferrer'; });
document.querySelectorAll('.year').forEach(el => { el.textContent = new Date().getFullYear(); });

// Hero: tick a set to log it, the way the app does.
const logger = document.querySelector('.logger');
if (logger) {
  const ticks = [...logger.querySelectorAll('.tick')], rest = logger.querySelector('.rest');
  const clock = rest.querySelector('output'), bar = rest.querySelector('i'), record = logger.querySelector('.record');
  const progress = logger.querySelector('.progress'), status = logger.querySelector('[role=status]');
  let left = 0, total = 90, timer;
  const draw = () => {
    clock.textContent = Math.floor(left / 60) + ':' + String(left % 60).padStart(2, '0');
    bar.style.setProperty('--left', Math.min(100, left / total * 100) + '%');
  };
  const stop = () => { clearInterval(timer); rest.hidden = true; };
  const start = () => {
    clearInterval(timer); left = total = 90; rest.hidden = false; draw();
    timer = setInterval(() => { left -= 1; if (left <= 0) stop(); else draw(); }, 1000);
  };
  ticks.forEach((tick, index) => tick.addEventListener('click', () => {
    const on = tick.getAttribute('aria-pressed') !== 'true';
    tick.setAttribute('aria-pressed', on);
    const done = ticks.filter(t => t.getAttribute('aria-pressed') === 'true').length;
    progress.textContent = done + ' of ' + ticks.length + ' sets';
    record.hidden = ticks[0].getAttribute('aria-pressed') !== 'true';
    if (on && done < ticks.length) start(); else stop();
    status.textContent = on ? 'Set ' + (index + 1) + ' logged.' + (index === 0 ? ' New record, 87.5 kilograms.' : '') + (done < ticks.length ? ' Rest started.' : ' All sets done.') : 'Set ' + (index + 1) + ' cleared.';
  }));
  rest.querySelector('.add').addEventListener('click', () => { left += 15; total = Math.max(total, left); draw(); });
  rest.querySelector('.skip-rest').addEventListener('click', stop);
}

// Accent colours: swap the screenshot and the background.
const colours = document.querySelector('.colours');
if (colours) {
  const shot = colours.querySelector('.device img');
  colours.querySelectorAll('input').forEach(input => input.addEventListener('change', () => {
    shot.src = input.dataset.shot; shot.alt = 'Reps Home in ' + input.value;
    colours.style.setProperty('--tone', input.dataset.tone);
    colours.querySelector('.colour-name').textContent = input.value;
  }));
}

// Copy buttons on the Connect page.
document.querySelectorAll('[data-copy]').forEach(button => {
  if (!navigator.clipboard) { button.remove(); return; }
  button.addEventListener('click', async () => {
    try { await navigator.clipboard.writeText(button.previousElementSibling.textContent.trim()); button.textContent = 'Copied'; }
    catch { button.textContent = 'Select and copy'; }
    setTimeout(() => { button.textContent = 'Copy'; }, 2000);
  });
});

// Contents list: mark the section being read.
const toc = [...document.querySelectorAll('.toc a')];
if (toc.length && 'IntersectionObserver' in window) {
  const seen = new IntersectionObserver(entries => entries.forEach(entry => {
    if (entry.isIntersecting) toc.forEach(a => a.classList.toggle('here', a.hash === '#' + entry.target.id));
  }), { rootMargin: '-10% 0px -75% 0px' });
  toc.forEach(a => { const target = document.getElementById(a.hash.slice(1)); if (target) seen.observe(target); });
}
