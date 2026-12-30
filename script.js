(() => {
  // Example month-end in the hero: approve each item to close the month
  const card = document.getElementById('close');
  const result = card.querySelector('.result');
  card.querySelectorAll('.items button').forEach(b => b.addEventListener('click', () => {
    const ok = document.createElement('span');
    ok.className = 'ok';
    ok.textContent = 'Approved';
    b.replaceWith(ok);
    const left = card.querySelectorAll('.items button');
    if (left.length) {
      result.innerHTML = `<p>${left.length} left to approve</p>`;
      left[0].focus({ preventScroll: true });
    } else {
      result.innerHTML = '<p><b>November is closed.</b>Your team can get on with December.</p><a href="#book">Book a call</a>';
      result.querySelector('a').focus({ preventScroll: true });
    }
  }));

  // Load the calendar only when the visitor gets near it
  const frame = document.querySelector('.cal iframe');
  const load = () => { frame.src = `${frame.dataset.src}&embed_domain=${location.hostname}`; };
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { io.disconnect(); load(); } }, { rootMargin: '600px' });
    io.observe(frame);
  } else load();
})();
