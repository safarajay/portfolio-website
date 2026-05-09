const navToggle = document.querySelector('.nav-toggle');
const primaryNav = document.querySelector('.primary-nav');

navToggle?.addEventListener('click', () => {
    const expanded = navToggle.getAttribute('aria-expanded') === 'true';
    navToggle.setAttribute('aria-expanded', String(!expanded));
    primaryNav?.classList.toggle('nav-open');
});

const navLinks = document.querySelectorAll('.primary-nav a');
navLinks.forEach((link) => {
    link.addEventListener('click', () => {
        primaryNav?.classList.remove('nav-open');
        navToggle?.setAttribute('aria-expanded', 'false');
    });
});
