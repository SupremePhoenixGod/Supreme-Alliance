document.addEventListener('DOMContentLoaded', () => {
    const hamburger = document.querySelector('.hamburger');
    const navUl = document.querySelector('nav ul');

    hamburger.setAttribute('aria-label', 'Toggle navigation menu');

    hamburger.addEventListener('click', () => {
        navUl.classList.toggle('active');
    });
});
