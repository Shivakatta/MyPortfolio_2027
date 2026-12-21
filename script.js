const btn = document.querySelector('.menu-btn');
const menu = document.querySelector('nav ul');
if (btn) {
  btn.addEventListener('click', () => menu.classList.toggle('open'));
}

const current = location.pathname.split('/').pop() || 'index.html';
document.querySelectorAll('nav ul a').forEach(link => {
  if (link.getAttribute('href') === current) link.classList.add('active');
});

const observer = new IntersectionObserver(entries => {
  entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('show'); });
}, { threshold: 0.12 });
document.querySelectorAll('.fade').forEach(el => observer.observe(el));
