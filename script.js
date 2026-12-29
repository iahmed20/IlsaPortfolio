{
  // Footer year
  const year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();

  // Type the hero line one key at a time, with uneven ribbon ink like a real typewriter.
  const line = document.querySelector('[data-type]');
  const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (line) {
    const text = line.textContent.trim();
    line.setAttribute('aria-label', text);
    line.textContent = '';

    const chars = [...text].map(c => {
      const s = document.createElement('span');
      s.className = 'ch' + (still ? '' : ' is-hidden');
      s.setAttribute('aria-hidden', 'true');
      s.textContent = c;
      // Each strike lands a little differently: ink density, height, tilt.
      s.style.opacity = (0.8 + Math.random() * 0.2).toFixed(2);
      s.style.transform = `translateY(${(Math.random() * 2.4 - 1.2).toFixed(1)}px) rotate(${(Math.random() * 1.6 - 0.8).toFixed(1)}deg)`;
      line.appendChild(s);
      return s;
    });

    const caret = document.createElement('span');
    caret.className = 'caret';
    caret.setAttribute('aria-hidden', 'true');
    line.appendChild(caret);

    if (!still) {
      line.insertBefore(caret, chars[0]);
      let i = 0;
      const strike = () => {
        if (i >= chars.length) return;
        chars[i].classList.remove('is-hidden');
        line.insertBefore(caret, chars[i].nextSibling);
        i++;
        setTimeout(strike, 150 + Math.random() * 140);
      };
      setTimeout(strike, 450);
    }
  }
}

{
  // Show how long each role ran, counting "present" up to today.
  const months = s => { const [y, m] = s.split('-').map(Number); return y * 12 + (m - 1); };
  const now = new Date();
  for (const el of document.querySelectorAll('.entry__when[data-from]')) {
    const end = el.dataset.to ? months(el.dataset.to) : now.getFullYear() * 12 + now.getMonth();
    const n = end - months(el.dataset.from) + 1;
    const y = Math.floor(n / 12), m = n % 12;
    const out = el.querySelector('.dur');
    if (out) out.textContent = [y && `${y} yr${y > 1 ? 's' : ''}`, m && `${m} mo${m > 1 ? 's' : ''}`].filter(Boolean).join(' ');
  }
}
