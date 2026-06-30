// Gallery Page JavaScript

// Balloon animation system
function createBalloon() {
    const container = document.getElementById('balloon-container');
    if (!container) return;
    
    const balloon = document.createElement('div');
    balloon.classList.add('balloon');
    
    const colors = ['#ff4a75', '#ffca28', '#26a69a', '#29b6f6', '#ab47bc', '#ff5722'];
    const randomColor = colors[Math.floor(Math.random() * colors.length)];
    balloon.style.backgroundColor = randomColor;
    
    balloon.style.left = Math.random() * 100 + 'vw';
    balloon.style.animationDuration = (Math.random() * 3 + 4) + 's';
    
    container.appendChild(balloon);
    
    setTimeout(() => {
        balloon.remove();
    }, 7000);
}

// Create balloons every 500ms
setInterval(createBalloon, 500);

// Fireworks Engine
function startFireworks() {
    const canvas = document.getElementById("fireworksCanvas");
    if (!canvas) return;
    
    const ctx = canvas.getContext("2d");
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    
    let particles = [];
    
    class Particle {
        constructor(x, y, color) {
            this.x = x;
            this.y = y;
            this.color = color;
            this.radius = Math.random() * 3 + 1;
            this.velocity = {
                x: (Math.random() - 0.5) * 8,
                y: (Math.random() - 0.5) * 8
            };
            this.alpha = 1;
            this.friction = 0.95;
        }
        
        draw() {
            ctx.save();
            ctx.globalAlpha = this.alpha;
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2, false);
            ctx.fillStyle = this.color;
            ctx.fill();
            ctx.restore();
        }
        
        update() {
            this.velocity.x *= this.friction;
            this.velocity.y *= this.friction;
            this.y += 0.1;
            this.x += this.velocity.x;
            this.y += this.velocity.y;
            this.alpha -= 0.01;
        }
    }
    
    function createFirework(x, y) {
        const colors = ['#ff4a75', '#ffca28', '#26a69a', '#29b6f6', '#ab47bc', '#ff5722'];
        const color = colors[Math.floor(Math.random() * colors.length)];
        for (let i = 0; i < 40; i++) {
            particles.push(new Particle(x, y, color));
        }
    }
    
    function animate() {
        requestAnimationFrame(animate);
        ctx.fillStyle = 'rgba(0, 0, 0, 0.1)';
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        
        particles.forEach((particle, index) => {
            if (particle.alpha > 0) {
                particle.update();
                particle.draw();
            } else {
                particles.splice(index, 1);
            }
        });
    }
    
    // Auto fireworks
    setInterval(() => {
        const x = Math.random() * canvas.width;
        const y = Math.random() * (canvas.height * 0.6);
        createFirework(x, y);
    }, 800);
    
    animate();
}

// Start fireworks when page loads
window.addEventListener('load', () => {
    startFireworks();
});

// Handle window resize
window.addEventListener('resize', () => {
    const canvas = document.getElementById("fireworksCanvas");
    if(canvas) {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    }
});

// Share & Add More functions
function shareMemories() {
    alert("🔗 Share link copied to clipboard! Share these beautiful birthday moments with your friends.");
}

function addMorePhotos() {
    alert("📸 Redirecting to photo uploader... Choose your favorite frames!");
}

// Add click effect to photos
document.querySelectorAll('.photo-frame').forEach(frame => {
    frame.addEventListener('click', function() {
        const rect = this.getBoundingClientRect();
        const x = rect.left + rect.width / 2;
        const y = rect.top + rect.height / 2;
        
        const canvas = document.getElementById("fireworksCanvas");
        if (!canvas) return;
        
        const ctx = canvas.getContext("2d");
        
        for (let i = 0; i < 20; i++) {
            const particle = {
                x: x,
                y: y,
                color: ['#ff4a75', '#ffca28', '#26a69a', '#29b6f6', '#ab47bc'][Math.floor(Math.random() * 5)],
                radius: Math.random() * 3 + 1,
                velocity: {
                    x: (Math.random() - 0.5) * 10,
                    y: (Math.random() - 0.5) * 10
                },
                alpha: 1,
                friction: 0.95
            };
            
            function animateParticle() {
                if (particle.alpha > 0) {
                    particle.velocity.x *= particle.friction;
                    particle.velocity.y *= particle.friction;
                    particle.y += 0.1;
                    particle.x += particle.velocity.x;
                    particle.y += particle.velocity.y;
                    particle.alpha -= 0.02;
                    
                    ctx.save();
                    ctx.globalAlpha = particle.alpha;
                    ctx.beginPath();
                    ctx.arc(particle.x, particle.y, particle.radius, 0, Math.PI * 2, false);
                    ctx.fillStyle = particle.color;
                    ctx.fill();
                    ctx.restore();
                    
                    requestAnimationFrame(animateParticle);
                }
            }
            
            animateParticle();
        }
    });
});

// Add fade-in animation on scroll via Intersection Observer
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

document.querySelectorAll('.photo-frame').forEach(frame => {
    observer.observe(frame);
});

console.log("Birthday Memory Page successfully loaded!");