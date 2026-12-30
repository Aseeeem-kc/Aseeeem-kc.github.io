(() => {
  // "You're the AI today" puzzle in the hero
  const charges = [
    { q: 'A cafe on a Saturday. Business or not?', opts: ['Business', 'Personal', 'Ask the owner'], right: 0,
      code: 'Staff meals', answer: 'It’s the team breakfast.',
      why: 'This cafe on a Saturday is always the team. Only the bookkeeper knew that.' },
    { q: 'Two charges of $420, two days apart. What happened?', opts: ['Charged twice', 'Two real bills', 'Ask the owner'], right: 1,
      code: 'Two bills', answer: 'Both are real. There are two offices.',
      why: 'Each office gets its own bill, so check the address before calling it a duplicate.' },
    { q: 'Fuel on a Sunday. Business or not?', opts: ['Business', 'Personal', 'Ask the owner'], right: 2,
      code: 'Sent to owner', answer: 'Ask the owner. Nobody has a rule for this.',
      why: 'A good system stops here and asks, then remembers the answer for next month.' }
  ];
  const root = document.getElementById('puzzle');
  const rows = root.querySelectorAll('.charges li');
  const q = root.querySelector('.q'), why = root.querySelector('.why'), opts = root.querySelector('.opts');
  let score = 0;

  const show = (title, text, controls) => {
    q.textContent = title;
    why.textContent = text;
    why.hidden = !text;
    opts.replaceChildren(...controls);
  };
  const button = (label, onClick, cls = '') => {
    const b = document.createElement('button');
    b.type = 'button'; b.textContent = label; b.className = cls;
    b.addEventListener('click', onClick);
    return b;
  };
  const ask = i => {
    rows.forEach((r, n) => r.classList.toggle('on', n === i));
    show(charges[i].q, '', charges[i].opts.map((o, n) => button(o, () => reveal(i, n))));
  };
  const reveal = (i, picked) => {
    const c = charges[i], hit = picked === c.right;
    if (hit) score++;
    rows[i].classList.replace('on', 'done');
    rows[i].querySelector('.code').textContent = c.code;
    const last = i === charges.length - 1;
    show((hit ? 'Right. ' : 'Not quite. ') + c.answer, c.why,
      [button(last ? 'See how you did' : 'Next charge', () => { last ? finish() : ask(i + 1); q.focus({ preventScroll: true }); }, 'next')]);
    q.focus({ preventScroll: true });
  };
  const finish = () => {
    const a = document.createElement('a');
    a.href = '#book'; a.textContent = 'Book a call';
    show(`You got ${score} of 3, and the statement never had the answers.`,
      'They were in people’s heads. Getting those rules written down is the first thing I do.', [a]);
  };
  ask(0);

  // Load the calendar only when the visitor gets near it
  const frame = document.querySelector('.cal iframe');
  const load = () => { frame.src = `${frame.dataset.src}&embed_domain=${location.hostname}`; };
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { io.disconnect(); load(); } }, { rootMargin: '600px' });
    io.observe(frame);
  } else load();
})();
