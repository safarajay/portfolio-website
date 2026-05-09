const navToggle = document.querySelector('.nav-toggle');
const primaryNav = document.querySelector('.primary-nav');

navToggle?.addEventListener('click', () => {
    const expanded = navToggle.getAttribute('aria-expanded') === 'true';
    navToggle.setAttribute('aria-expanded', String(!expanded));
    primaryNav?.classList.toggle('active');
});

const navLinks = document.querySelectorAll('.primary-nav a');
navLinks.forEach((link) => {
    link.addEventListener('click', () => {
        primaryNav?.classList.remove('active');
        navToggle?.setAttribute('aria-expanded', 'false');
    });
});
