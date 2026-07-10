const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('nav');
menuButton.addEventListener('click', () => { const open = nav.classList.toggle('open'); menuButton.setAttribute('aria-expanded', open); menuButton.innerHTML = open ? 'Close <span>×</span>' : 'Menu <span>+</span>'; });
document.querySelectorAll('nav a').forEach(link => link.addEventListener('click', () => { nav.classList.remove('open'); menuButton.setAttribute('aria-expanded', 'false'); menuButton.innerHTML = 'Menu <span>+</span>'; }));
const track = document.querySelector('.project-track');
document.querySelector('.next').addEventListener('click', () => track.scrollBy({left: 380, behavior: 'smooth'}));
document.querySelector('.prev').addEventListener('click', () => track.scrollBy({left: -380, behavior: 'smooth'}));
