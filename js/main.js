document.addEventListener('DOMContentLoaded', () => {
    // 1. Reveal on Scroll
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, { threshold: 0.1 });

    document.querySelectorAll('.reveal').forEach((el, i) => {
        el.style.transitionDelay = `${i * 0.1}s`;
        observer.observe(el);
    });

    // 2. Efecto de seguimiento de mouse en Feature Cards
    document.querySelectorAll('.feature-card').forEach(card => {
        card.addEventListener('mousemove', e => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            card.style.setProperty('--x', `${x}px`);
            card.style.setProperty('--y', `${y}px`);
        });
    });

    // 3. Parallax suave en la imagen Hero
    const heroImage = document.querySelector('.image-card');
    document.addEventListener('mousemove', e => {
        const moveX = (e.clientX - window.innerWidth / 2) * 0.01;
        const moveY = (e.clientY - window.innerHeight / 2) * 0.01;
        if(heroImage) {
            heroImage.style.transform = `rotateX(${-moveY}deg) rotateY(${moveX}deg)`;
        }
    });

    // 4. Navbar Scroll Effect
    window.addEventListener('scroll', () => {
        const nav = document.querySelector('.navbar');
        nav.classList.toggle('scrolled', window.scrollY > 50);
    });
});