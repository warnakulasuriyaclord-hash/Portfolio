// Mobile navigation menu
const menu = document.querySelector('.menu');
const links = document.querySelector('#links');

menu.addEventListener('click', () => {
    const isOpen = links.classList.toggle('open');
    menu.setAttribute('aria-expanded', String(isOpen));
});

// Close the mobile menu after selecting a navigation link.
links.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
        links.classList.remove('open');
        menu.setAttribute('aria-expanded', 'false');
    });
});

// Close the mobile menu when the Escape key is pressed.
document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
        links.classList.remove('open');
        menu.setAttribute('aria-expanded', 'false');
    }
});

// Display the current year in the footer.
document.querySelector('#year').textContent = new Date().getFullYear();
