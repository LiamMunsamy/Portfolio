document.addEventListener('DOMContentLoaded', () => {
    const timeline = document.querySelector('.timeline-container');

    // Create pulsating orb
    const orb = document.createElement('div');
    orb.classList.add('timeline-orb');
    timeline.appendChild(orb);

    let orbY = 0;
    let direction = 1;
    const speed = 1.5;
    let pulseScale = 1;
    let pulseDirection = 1;

    function animateOrb() {
        const timelineHeight = timeline.offsetHeight;
        orbY += speed * direction;
        if (orbY > timelineHeight - 20) direction = -1;
        if (orbY < 0) direction = 1;

        orb.style.top = orbY + 'px';

        // Pulse effect
        pulseScale += 0.01 * pulseDirection;
        if (pulseScale > 1.3) pulseDirection = -1;
        if (pulseScale < 0.8) pulseDirection = 1;
        orb.style.transform = `translateX(-50%) scale(${pulseScale})`;

        requestAnimationFrame(animateOrb);
    }
    animateOrb();

    // Fade-in items on scroll
    const timelineItems = document.querySelectorAll('.fade-in');
    const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, { threshold: 0.1 });
    timelineItems.forEach(item => observer.observe(item));

    // --- Sparkle effect on mouse near timeline ---
    const sparkleCanvas = document.createElement('canvas');
    sparkleCanvas.width = timeline.offsetWidth;
    sparkleCanvas.height = timeline.offsetHeight;
    sparkleCanvas.style.position = 'absolute';
    sparkleCanvas.style.top = '0';
    sparkleCanvas.style.left = '50%';
    sparkleCanvas.style.transform = 'translateX(-50%)';
    sparkleCanvas.style.pointerEvents = 'none';
    timeline.appendChild(sparkleCanvas);

    const ctx = sparkleCanvas.getContext('2d');
    const particles = [];

    document.addEventListener('mousemove', (e) => {
        const rect = timeline.getBoundingClientRect();
        // Only trigger sparkles near timeline
        if (e.clientX > rect.left - 50 && e.clientX < rect.right + 50) {
            particles.push({
                x: e.clientX - rect.left,
                y: e.clientY - rect.top,
                size: Math.random() * 3 + 1,
                alpha: 1,
                speedY: Math.random() * -1 - 0.5,
                speedX: (Math.random() - 0.5) * 1.5
            });
        }
    });

    function drawParticles() {
        ctx.clearRect(0, 0, sparkleCanvas.width, sparkleCanvas.height);
        for (let i = particles.length - 1; i >= 0; i--) {
            const p = particles[i];
            ctx.fillStyle = `rgba(255,60,60,${p.alpha})`;
            ctx.beginPath();
            ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
            ctx.fill();

            p.y += p.speedY;
            p.x += p.speedX;
            p.alpha -= 0.02;

            if (p.alpha <= 0) particles.splice(i, 1);
        }
        requestAnimationFrame(drawParticles);
    }

    drawParticles();
});
