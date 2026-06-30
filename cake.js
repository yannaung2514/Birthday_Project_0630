// Birthday Cake Page JavaScript

// Generate floating confetti
function createConfetti() {
    const container = document.getElementById('confettiContainer');
    if (!container) return;

    const confetti = document.createElement('div');
    confetti.classList.add('confetti');

    const colors = ['#ff6b6b', '#4ecdc4', '#ffe66d', '#ff6b9d', '#c44dff', '#ff9f43'];
    const randomColor = colors[Math.floor(Math.random() * colors.length)];
    confetti.style.backgroundColor = randomColor;

    confetti.style.left = Math.random() * 100 + 'vw';
    confetti.style.animationDuration = (Math.random() * 2 + 3) + 's';
    confetti.style.animationDelay = Math.random() * 2 + 's';

    container.appendChild(confetti);

    setTimeout(() => {
        confetti.remove();
    }, 6000);
}

// Create confetti every 400ms
setInterval(createConfetti, 400);

// Allow clicking the cake to create burst effect
document.querySelector('.cake-wrapper').addEventListener('click', function() {
    const container = document.getElementById('confettiContainer');
    
    for (let i = 0; i < 20; i++) {
        setTimeout(() => createConfetti(), i * 50);
    }
});

console.log("🎂 Birthday Cake page loaded! Make a wish!");
