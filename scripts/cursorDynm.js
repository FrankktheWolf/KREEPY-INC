const heroContainer = document.getElementById('hero-section');
const heroimg = document.getElementById('hero-image');
const mouseRadius = '100px';

/*hover peek effect*/
heroContainer.addEventListener('mousemove', (e) => {
    const rect = heroContainer.getBoundingClientRect();
    const MouseX = e.clientX - rect.left;
    const MouseY = e.clientY - rect.top;

    heroContainer.style.setProperty('--x', `${MouseX}px`);
    heroContainer.style.setProperty('--y', `${MouseY}px`);

});

heroContainer.addEventListener('mouseenter', () => {
    heroContainer.style.setProperty('--radius', mouseRadius);
    setTimeout(() => heroContainer.classList.add('active'), 150);
});

heroContainer.addEventListener('mouseleave', () => {
    heroContainer.classList.remove('active');
    heroContainer.style.setProperty('--radius', '0px');
});