const links = document.querySelectorAll('nav a');


links.forEach(link => {
link.addEventListener('click', e => {
e.preventDefault();
const target = document.querySelector(e.target.getAttribute('href'));
target.scrollIntoView({ behavior: 'smooth' });
});
});


// Scroll header effect
const header = document.querySelector('.header');
window.addEventListener('scroll', () => {
if (window.scrollY > 50) header.classList.add('active');
else header.classList.remove('active');
});


// Contact form basic message
const form = document.querySelector('form');
form.addEventListener('submit', e => {
e.preventDefault();
alert('Message sent successfully!');
form.reset();
});