const buttons = document.querySelectorAll('.topbar button');
const panels = document.querySelectorAll('.panel');

function show(id) {
  panels.forEach(p => p.classList.toggle('active', p.id === id));
  buttons.forEach(b => b.classList.toggle('active', b.dataset.target === id));
  document.body.classList.toggle('on-cv', id === 'cv');
  try {
    history.replaceState(null, '', '#' + id);
  } catch (e) {

  }
}

buttons.forEach(b => b.addEventListener('click', () => show(b.dataset.target)));
document.querySelectorAll('[data-goto]').forEach(b =>
  b.addEventListener('click', () => show(b.dataset.goto))
);

const hash = location.hash.slice(1);
show([...panels].some(p => p.id === hash) ? hash : 'home');