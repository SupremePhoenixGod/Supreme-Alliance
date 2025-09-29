document.addEventListener('DOMContentLoaded', () => {
    const hamburger = document.querySelector('.hamburger');
    const navUl = document.querySelector('nav ul');
    const loader = document.getElementById('loader');
    const header = document.querySelector('header');
    const navLinks = document.querySelectorAll('nav ul li a');

    window.addEventListener('load', () => {
        loader.style.display = 'none';
    });

    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    hamburger.setAttribute('aria-label', 'Toggle navigation menu');

    hamburger.addEventListener('click', () => {
        navUl.classList.toggle('active');
        if (navUl.classList.contains('active')) {
            navLinks.forEach((link, index) => {
                link.style.animationDelay = `${index * 0.1}s`;
            });
        }
    });

    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const targetId = e.target.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            targetSection.scrollIntoView({ behavior: 'smooth' });
            navUl.classList.remove('active');
        });
    });
});
