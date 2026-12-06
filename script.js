// CodeAlpha Task 3 - Personal Portfolio
//
// ============================================================
//  EDIT THIS PART TO UPDATE THE PORTFOLIO
//  Everything on the page that changes over time lives here.
// ============================================================

// TODO: replace with your real email address.
// While this still contains "REPLACE", the contact form and Email button
// stay switched off and tell the visitor the address is not set yet.
const CONTACT_EMAIL = 'REPLACE_WITH_YOUR_EMAIL@example.com';

// Leave a link as '' until you have the real URL. An empty link shows as "not set yet".
const PROFILE_LINKS = {
  github: 'https://github.com/farazjadoon100-maker',
  linkedin: '', // TODO: paste your LinkedIn profile URL
};

// level: 'project'    = used in my projects
//        'coursework' = practised in coursework
//        'learning'   = currently learning
const SKILLS = [
  { category: 'Frontend Development', items: [
    { name: 'HTML5', level: 'project' },
    { name: 'CSS3', level: 'project' },
    { name: 'JavaScript', level: 'project' },
    { name: 'React.js', level: 'project' },
  ] },
  { category: 'Backend Development', items: [
    { name: 'Python', level: 'coursework' },
    { name: 'Django', level: 'coursework' },
    { name: 'Django REST Framework', level: 'coursework' },
  ] },
  { category: 'Programming Languages', items: [
    { name: 'Python', level: 'coursework' },
    { name: 'JavaScript', level: 'project' },
    { name: 'C#', level: 'project' },
  ] },
  { category: 'Database Management', items: [
    { name: 'MySQL', level: 'project' },
    { name: 'SQL', level: 'project' },
  ] },
  { category: 'Development Tools', items: [
    { name: 'Git', level: 'project' },
    { name: 'GitHub', level: 'project' },
    { name: 'Visual Studio', level: 'project' },
    { name: 'VS Code', level: 'project' },
  ] },
];

// status: 'completed' or 'in-progress'. Leave link as '' if there is no certificate link yet.
const CERTIFICATES = [
  {
    provider: 'Meta',
    title: 'Meta Full-Stack Developer',
    type: 'Professional Certificate',
    status: 'completed',
    link: '', // TODO: paste the Coursera verify link
  },
  {
    provider: 'Meta',
    title: 'Meta Front-End Developer',
    type: 'Professional Certificate (includes Advanced React)',
    status: 'completed',
    link: 'https://coursera.org/verify/professional-cert/KM263XVMTQ8E',
  },
  {
    provider: 'IBM',
    title: 'IBM Software Engineering',
    type: 'Certificate',
    status: 'completed',
    link: '', // TODO: paste the verify link
  },
  {
    provider: 'Meta',
    title: 'Meta Database Engineer',
    type: 'Professional Certificate',
    status: 'in-progress',
    link: '',
  },
];

// To add a project: copy one block, change the text, and put its screenshots in /assets.
// Leave repo or live as '' if there is no link.
const PROJECTS = [
  {
    title: 'Blood Bank Management System',
    context: 'University semester project',
    description: 'A desktop application for managing blood donors, blood groups and administrative operations.',
    points: [
      'Dashboard showing the number of registered donors',
      'Add, update and delete donor records stored in MySQL',
      'Search donors by name or blood group',
      'Input validation, for example donor age and contact number',
    ],
    tech: ['C#', 'Windows Forms', 'MySQL'],
    images: [
      { file: 'assets/bloodbank-dashboard.jpg', alt: 'Blood Bank Management System dashboard' },
      { file: 'assets/bloodbank-donors.jpg', alt: 'Donor management screen with donor records' },
    ],
    repo: '',
    live: '',
  },
  {
    title: 'Little Lemon Restaurant Booking',
    context: 'Meta Full-Stack Developer learning journey',
    description: 'A restaurant table-booking application. The front end is a React app; the restaurant API was built with Django REST Framework in the back-end part of the programme.',
    points: [
      'Responsive React front end with home, menu, booking and contact pages',
      'Booking form with validation and available times that change with the chosen date',
      'Booking API module for fetching times and submitting a reservation',
      'Unit tests with Jest and React Testing Library',
    ],
    tech: ['React', 'JavaScript', 'Django REST Framework'],
    images: [
      { file: 'assets/littlelemon-home.jpg', alt: 'Little Lemon home page' },
      { file: 'assets/littlelemon-booking.jpg', alt: 'Little Lemon table booking form' },
    ],
    repo: 'https://github.com/farazjadoon100-maker/little-lemon-capstone',
    live: '',
  },
];

// ============================================================
//  PAGE CODE - no need to edit below this line
// ============================================================

const STATUS_LABEL = { completed: 'Completed', 'in-progress': 'In progress' };
const emailIsSet = !CONTACT_EMAIL.includes('REPLACE');

// Small helper so text from the lists above is always shown as text, never run as HTML
function escapeHtml(text) {
  const div = document.createElement('div');
  div.textContent = text;
  return div.innerHTML;
}

function externalLink(url, label) {
  return `<a class="link" href="${escapeHtml(url)}" target="_blank" rel="noopener">${label} &rarr;</a>`;
}

// ---- Build the sections from the lists ----
document.getElementById('skillsGrid').innerHTML = SKILLS.map((group) => `
  <article class="card">
    <h4>${escapeHtml(group.category)}</h4>
    <ul class="skill-list">
      ${group.items.map((skill) => `<li><span class="dot lvl-${skill.level}" title="${
        { project: 'Used in my projects', coursework: 'Practised in coursework', learning: 'Currently learning' }[skill.level]
      }"></span>${escapeHtml(skill.name)}</li>`).join('')}
    </ul>
  </article>`).join('');

document.getElementById('certGrid').innerHTML = CERTIFICATES.map((cert) => `
  <article class="card cert">
    <span class="provider">${escapeHtml(cert.provider)}</span>
    <h4>${escapeHtml(cert.title)}</h4>
    <p>${escapeHtml(cert.type)}</p>
    <div class="row">
      <span class="badge ${cert.status}">${STATUS_LABEL[cert.status]}</span>
      ${cert.link ? externalLink(cert.link, 'View certificate') : ''}
    </div>
  </article>`).join('');

document.getElementById('resumeCerts').innerHTML = CERTIFICATES.map((cert) => `
  <div class="item">
    <span class="when">${STATUS_LABEL[cert.status]}</span>
    <h5>${escapeHtml(cert.title)}</h5>
    <p>${escapeHtml(cert.provider)} &middot; ${escapeHtml(cert.type)}</p>
  </div>`).join('');

document.getElementById('projectGrid').innerHTML = PROJECTS.map((project) => `
  <article class="card project">
    ${project.images.length ? `<div class="shots">${project.images.map((img) =>
      `<a href="${img.file}" target="_blank" rel="noopener" aria-label="Open screenshot: ${escapeHtml(img.alt)}"><img src="${img.file}" alt="${escapeHtml(img.alt)}" loading="lazy"></a>`).join('')}</div>` : ''}
    <span class="context">${escapeHtml(project.context)}</span>
    <h4>${escapeHtml(project.title)}</h4>
    <p>${escapeHtml(project.description)}</p>
    <ul class="points">${project.points.map((point) => `<li>${escapeHtml(point)}</li>`).join('')}</ul>
    <ul class="tags">${project.tech.map((tech) => `<li>${escapeHtml(tech)}</li>`).join('')}</ul>
    ${project.repo || project.live ? `<div class="links-row">
      ${project.repo ? externalLink(project.repo, 'View code on GitHub') : ''}
      ${project.live ? externalLink(project.live, 'Open live site') : ''}
    </div>` : ''}
  </article>`).join('');

// Contact buttons: a link that is not set yet shows as a dashed, switched-off button
function socialButton(label, url) {
  return url
    ? `<a class="button" href="${escapeHtml(url)}" target="_blank" rel="noopener">${label}</a>`
    : `<span class="button unset" title="Link not set yet">${label} (not set yet)</span>`;
}
document.getElementById('socials').innerHTML =
  socialButton('LinkedIn', PROFILE_LINKS.linkedin) +
  socialButton('GitHub', PROFILE_LINKS.github) +
  (emailIsSet
    ? `<a class="button" href="mailto:${CONTACT_EMAIL}">Email</a>`
    : '<span class="button unset" title="Email not set yet">Email (not set yet)</span>');

// ---- Navigation ----
const nav = document.getElementById('nav');
const links = document.getElementById('links');
const menuBtn = document.getElementById('menuBtn');
const toTop = document.getElementById('toTop');

document.getElementById('year').textContent = new Date().getFullYear();

function setMenu(open) {
  links.classList.toggle('open', open);
  menuBtn.setAttribute('aria-expanded', String(open));
  menuBtn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
}
menuBtn.addEventListener('click', () => setMenu(!links.classList.contains('open')));
links.addEventListener('click', (event) => { if (event.target.matches('a')) setMenu(false); });

window.addEventListener('scroll', () => {
  nav.classList.toggle('scrolled', window.scrollY > 10);
  toTop.classList.toggle('show', window.scrollY > 500);
}, { passive: true });
toTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

// ---- Fade sections in when they scroll into view ----
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.08 });
document.querySelectorAll('.reveal').forEach((el) => revealObserver.observe(el));

// ---- Highlight the nav link of the section on screen ----
const navLinks = [...links.querySelectorAll('a')];
const sectionObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) return;
    navLinks.forEach((link) => link.classList.toggle('active', link.getAttribute('href') === `#${entry.target.id}`));
  });
}, { rootMargin: '-45% 0px -50% 0px' });
document.querySelectorAll('main section').forEach((section) => sectionObserver.observe(section));

// ---- Resume: print or save as PDF ----
document.getElementById('printBtn').addEventListener('click', () => window.print());

// ---- Contact form ----
const form = document.getElementById('contactForm');
const statusEl = document.getElementById('formStatus');

function validate(field) {
  const value = field.value.trim();
  let message = '';
  if (!value) message = 'This field is required.';
  else if (field.name === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) message = 'Enter a valid email address.';
  else if (field.name === 'message' && value.length < 10) message = 'Please write at least 10 characters.';

  field.classList.toggle('invalid', Boolean(message));
  form.querySelector(`[data-for="${field.name}"]`).textContent = message;
  return !message;
}

form.querySelectorAll('input, textarea').forEach((field) => {
  field.addEventListener('blur', () => validate(field));
});

form.addEventListener('submit', (event) => {
  event.preventDefault();
  statusEl.textContent = '';
  statusEl.classList.remove('warn');
  const fields = [...form.querySelectorAll('input, textarea')];
  const allValid = fields.map(validate).every(Boolean);
  if (!allValid) {
    form.querySelector('.invalid').focus();
    return;
  }

  if (!emailIsSet) {
    statusEl.classList.add('warn');
    statusEl.textContent = 'The contact email is not set up yet. Please use the profile buttons above for now.';
    return;
  }

  // No server is needed: this opens the visitor's own email app with the message filled in.
  const name = form.elements['name'].value.trim();
  const subject = encodeURIComponent(`Portfolio message from ${name}`);
  const body = encodeURIComponent(`${form.elements['message'].value.trim()}\n\nFrom: ${name} (${form.elements['email'].value.trim()})`);
  window.location.href = `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`;
  statusEl.textContent = 'Your email app should now open with the message ready to send.';
  form.reset();
});
