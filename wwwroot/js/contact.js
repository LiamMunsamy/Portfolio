document.addEventListener('DOMContentLoaded', () => {
    const canvas = document.getElementById('contactBackground');
    const ctx = canvas.getContext('2d');
    let width = canvas.width = canvas.offsetWidth;
    let height = canvas.height = canvas.offsetHeight;

    const topOffset = 120; // Reserve space for title/subtitle
    const circles = [];
    const circleCount = 15;

    for (let i = 0; i < circleCount; i++) {
        circles.push({
            x: Math.random() * width,
            y: Math.random() * (height - topOffset) + topOffset,
            radius: Math.random() * 10 + 5,
            speedX: (Math.random() - 0.5) * 0.3,
            speedY: (Math.random() - 0.5) * 0.3,
            alpha: Math.random() * 0.3 + 0.1,
            alphaDir: Math.random() > 0.5 ? 0.002 : -0.002 // fading direction
        });
    }

    function animate() {
        ctx.clearRect(0, 0, width, height);

        for (let c of circles) {
            // Draw circle
            ctx.beginPath();
            ctx.arc(c.x, c.y, c.radius, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(255,60,60,${c.alpha})`;
            ctx.fill();

            // Move circle
            c.x += c.speedX;
            c.y += c.speedY;

            if (c.x - c.radius < 0 || c.x + c.radius > width) c.speedX *= -1;
            if (c.y - c.radius < topOffset || c.y + c.radius > height) c.speedY *= -1;

            // Fade in/out
            c.alpha += c.alphaDir;
            if (c.alpha <= 0.05 || c.alpha >= 0.35) c.alphaDir *= -1;
        }

        requestAnimationFrame(animate);
    }

    animate();

    window.addEventListener('resize', () => {
        width = canvas.width = canvas.offsetWidth;
        height = canvas.height = canvas.offsetHeight;
    });
});
