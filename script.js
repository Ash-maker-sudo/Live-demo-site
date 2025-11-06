const year = document.getElementById('year'); year.textContent = new Date().getFullYear();

document.getElementById('helloBtn').addEventListener('click', () => {
  document.getElementById('helloMsg').textContent = 'Hello! Your site is wired up ✅';
});

// Fake contact form submit (for demos)
const form = document.getElementById('contactForm');
const status = document.getElementById('formStatus');
form.addEventListener('submit', (e) => {
  e.preventDefault();
  status.textContent = 'Sending...';
  setTimeout(() => status.textContent = 'Thanks! We will get back to you.', 600);
});

// Theme toggle
const html = document.documentElement;
const toggle = document.getElementById('themeToggle');
const saved = localStorage.getItem('theme') || 'dark';
html.setAttribute('data-theme', saved);
toggle.textContent = saved === 'dark' ? '🌙' : '☀️';
toggle.addEventListener('click', () => {
  const next = html.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
  html.setAttribute('data-theme', next);
  localStorage.setItem('theme', next);
  toggle.textContent = next === 'dark' ? '🌙' : '☀️';
});
