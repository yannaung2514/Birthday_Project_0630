// Jersey Page JavaScript

// Confetti Animation
function createConfetti() {
    const colors = ['#ff4a75', '#ffca28', '#26a69a', '#29b6f6', '#ab47bc', '#ff5722', '#ffeb3b', '#667eea', '#764ba2'];
    const confettiCount = 80;
    
    for (let i = 0; i < confettiCount; i++) {
        setTimeout(() => {
            const confetti = document.createElement('div');
            confetti.style.position = 'fixed';
            confetti.style.left = Math.random() * 100 + 'vw';
            confetti.style.top = '-10px';
            confetti.style.width = '10px';
            confetti.style.height = '10px';
            confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
            confetti.style.zIndex = '9998';
            confetti.style.pointerEvents = 'none';
            confetti.style.borderRadius = Math.random() > 0.5 ? '50%' : '0';
            confetti.style.transition = `all ${Math.random() * 2 + 2}s ease-in`;
            
            document.body.appendChild(confetti);
            
            // Animate falling
            setTimeout(() => {
                confetti.style.top = '105vh';
                confetti.style.transform = `rotate(${Math.random() * 720}deg)`;
                confetti.style.opacity = '0';
            }, 100);
            
            // Remove after animation
            setTimeout(() => {
                confetti.remove();
            }, 4000);
        }, i * 30);
    }
}

// Balloon Animation
function createBalloon() {
    const container = document.createElement('div');
    container.className = 'balloon-container';
    container.id = 'balloon-container';
    document.body.appendChild(container);
    
    const balloon = document.createElement('div');
    balloon.classList.add('balloon');
    
    // Balloon colors
    const colors = ['#ff4a75', '#ffca28', '#26a69a', '#29b6f6', '#ab47bc', '#667eea', '#764ba2'];
    const randomColor = colors[Math.floor(Math.random() * colors.length)];
    balloon.style.backgroundColor = randomColor;
    
    // Random position and speed
    balloon.style.left = Math.random() * 100 + 'vw';
    balloon.style.animationDuration = (Math.random() * 3 + 4) + 's';
    
    container.appendChild(balloon);
    
    // Remove balloon after animation
    setTimeout(() => {
        balloon.remove();
        container.remove();
    }, 7000);
}

// Create balloons periodically
setInterval(createBalloon, 800);

// Add balloon CSS dynamically
const style = document.createElement('style');
style.textContent = `
    .balloon {
        position: fixed;
        width: 40px;
        height: 50px;
        border-radius: 50% 50% 50% 50% / 40% 40% 60% 60%;
        bottom: -100px;
        animation: floatUp 6s linear infinite;
        pointer-events: none;
        z-index: 9997;
    }
    
    @keyframes floatUp {
        0% { bottom: -100px; transform: translateX(0); opacity: 0.8; }
        100% { bottom: 105%; transform: translateX(50px); opacity: 0; }
    }
`;
document.head.appendChild(style);

// Alternating age images every second with fade effect (Left side - 3 images)
let currentImage = 1;
const ageImage1 = document.getElementById('ageImage1');
const ageImage2 = document.getElementById('ageImage2');
const ageImage3 = document.getElementById('ageImage3');

if (ageImage1 && ageImage2 && ageImage3) {
    setInterval(() => {
        // Hide all images first
        ageImage1.classList.add('fade-out');
        ageImage2.classList.add('fade-out');
        ageImage3.classList.add('fade-out');
        
        setTimeout(() => {
            // Hide all
            ageImage1.style.display = 'none';
            ageImage2.style.display = 'none';
            ageImage3.style.display = 'none';
            
            // Show next image
            if (currentImage === 1) {
                ageImage1.style.display = 'block';
                ageImage1.classList.remove('fade-out');
                currentImage = 2;
            } else if (currentImage === 2) {
                ageImage2.style.display = 'block';
                ageImage2.classList.remove('fade-out');
                currentImage = 3;
            } else {
                ageImage3.style.display = 'block';
                ageImage3.classList.remove('fade-out');
                currentImage = 1;
            }
        }, 500);
    }, 1500);
}

// Alternating age images every second with fade effect (Right side - 3 images)
let currentRightImage = 1;
const ageImage4 = document.getElementById('ageImage4');
const ageImage5 = document.getElementById('ageImage5');
const ageImage6 = document.getElementById('ageImage6');

if (ageImage4 && ageImage5 && ageImage6) {
    setInterval(() => {
        // Hide all images first
        ageImage4.classList.add('fade-out');
        ageImage5.classList.add('fade-out');
        ageImage6.classList.add('fade-out');
        
        setTimeout(() => {
            // Hide all
            ageImage4.style.display = 'none';
            ageImage5.style.display = 'none';
            ageImage6.style.display = 'none';
            
            // Show next image
            if (currentRightImage === 1) {
                ageImage4.style.display = 'block';
                ageImage4.classList.remove('fade-out');
                currentRightImage = 2;
            } else if (currentRightImage === 2) {
                ageImage5.style.display = 'block';
                ageImage5.classList.remove('fade-out');
                currentRightImage = 3;
            } else {
                ageImage6.style.display = 'block';
                ageImage6.classList.remove('fade-out');
                currentRightImage = 1;
            }
        }, 500);
    }, 1500);
}

// Trigger confetti on page load
window.addEventListener('load', () => {
    setTimeout(createConfetti, 500);
});

// Add hover effect to stat boxes
const statBoxes = document.querySelectorAll('.stat-box');
statBoxes.forEach(box => {
    box.addEventListener('mouseenter', function() {
        this.style.transform = 'translateY(-5px) scale(1.05)';
    });
    
    box.addEventListener('mouseleave', function() {
        this.style.transform = 'translateY(0) scale(1)';
    });
});

// Add click effect to jersey frame
const jerseyFrame = document.querySelector('.jersey-frame');
if (jerseyFrame) {
    jerseyFrame.addEventListener('click', function() {
        this.style.transform = 'scale(1.05) rotate(2deg)';
        setTimeout(() => {
            this.style.transform = 'scale(1) rotate(0deg)';
        }, 300);
        
        // Trigger confetti on click
        createConfetti();
    });
}

// Add click effect to floating picture
const floatingPicture = document.querySelector('.floating-picture');
if (floatingPicture) {
    floatingPicture.addEventListener('click', function() {
        this.style.transform = 'scale(1.2) rotate(10deg)';
        setTimeout(() => {
            this.style.transform = 'scale(1) rotate(0deg)';
        }, 300);
        
        // Trigger confetti on click
        createConfetti();
    });
}

// Smooth scroll behavior
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Add keyboard navigation
document.addEventListener('keydown', function(e) {
    // Press 'C' to trigger confetti
    if (e.key === 'c' || e.key === 'C') {
        createConfetti();
    }
    
    // Press 'B' to go back
    if (e.key === 'b' || e.key === 'B') {
        window.location.href = 'index.html';
    }
});

// Console Easter Egg
console.log('%c🏀 Happy Birthday! %cGame On! 🎉', 
    'font-size: 20px; color: #e91e63;', 
    'font-size: 16px; color: #9c27b0;'
);
console.log('%c✨ Jersey #28 - Press "C" for confetti or "B" to go back!', 
    'font-size: 12px; color: #fff; background: linear-gradient(135deg, #fce4ec, #e1bee7); padding: 5px 10px; border-radius: 5px;'
);
