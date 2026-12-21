// make the white stars move

const canvas = document.getElementById('star-bg');
const ctx = canvas.getContext('2d');

// 0.1 = very slow if the user has enabled "reduced motion" on operating system level
// const slow = matchMedia('(prefers-reduced-motion: reduce)').matches ? 0.1 : 1;

const slow = 1;

let stars = [];
const starCount = 250;
let lastTime = 0;

function resize() {
    canvas.width = canvas.clientWidth;
    canvas.height = canvas.clientHeight;
}

function createStars() {
    stars = [];

    for (let i = 0; i < starCount; i++) {
        stars.push({
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height,
            r: Math.random() * 1.5 + 0.5,
            speed: Math.random() * 4.5 + 0.5,
            fill: `rgba(255, 255, 255, ${Math.random() * 0.8 + 0.2})`
        });
    }
}

function animate(time) {
    if (!lastTime) lastTime = time;
    // Normalize speed to 60 FPS (clamped so switching tabs doesn't cause a huge jump)
    const dt = Math.min((time - lastTime) / (1000 / 60), 3);
    lastTime = time;

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    for (const star of stars) {
        // move star to the left
        star.x -= star.speed * dt * slow;

        // restart the star on the right when it leaves the screen
        if (star.x < -10) {
            star.x = canvas.width + 10;
            star.y = Math.random() * canvas.height;
        }

        ctx.beginPath();
        ctx.arc(star.x, star.y, star.r, 0, Math.PI * 2);
        ctx.fillStyle = star.fill;
        ctx.fill();
    }

    requestAnimationFrame(animate);
}

window.addEventListener('resize', resize);

resize();
createStars();
requestAnimationFrame(animate);
