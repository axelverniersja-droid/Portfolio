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

// formulaire de contact : ouvre la messagerie avec le mail pré-rempli
const contactForm = document.getElementById('contact-form');

contactForm.addEventListener('submit', e => {
  e.preventDefault();
  const data = new FormData(contactForm);
  const body =
    data.get('message') +
    '\r\n\r\n--\r\n' +
    data.get('name') + '\r\n' +
    data.get('email');

  location.href =
    'mailto:axel.vernier.sja@gmail.com' +
    '?subject=' + encodeURIComponent(data.get('subject')) +
    '&body=' + encodeURIComponent(body);
});

// bouton Imprimer
document.getElementById('print-cv').addEventListener('click', () => window.print());

// nom de fichier proposé quand on "enregistre en PDF" depuis la fenêtre d'impression
const originalTitle = document.title;
window.addEventListener('beforeprint', () => { document.title = 'English_CV_Axel'; });
window.addEventListener('afterprint', () => { document.title = originalTitle; });