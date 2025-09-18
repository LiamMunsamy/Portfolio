// Flip Card Hover (only matters if you add <video>)
document.querySelectorAll(".project-card").forEach(card => {
    const video = card.querySelector(".project-video");

    card.addEventListener("mouseenter", () => {
        if (video) {
            video.currentTime = 0;
            video.play();
        }
    });

    card.addEventListener("mouseleave", () => {
        if (video) {
            video.pause();
            video.currentTime = 0;
        }
    });
});

// Watch Demo Button Click
document.querySelectorAll('.watch-demo-btn').forEach(btn => {
    btn.addEventListener('click', e => {
        // if it's a <button>, handle navigation via JS
        if (btn.tagName.toLowerCase() === "button") {
            e.preventDefault();
            const url = btn.getAttribute('data-url');
            if (url) {
                window.location.href = url;
            }
        }
        // if it's an <a>, normal navigation will work
    });
});
