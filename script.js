// Page Transition for Gallery Button
const galleryBtn = document.querySelector('.gallery-btn');
const pageTransition = document.getElementById('pageTransition');

if (galleryBtn && pageTransition) {
    galleryBtn.addEventListener('click', function(e) {
        e.preventDefault();
        const galleryUrl = this.getAttribute('href');
        
        // Trigger book flip transition
        pageTransition.classList.add('active');
        
        // Navigate after animation completes (0.8s for book flip)
        setTimeout(() => {
            window.location.href = galleryUrl;
        }, 800);
    });
}

// Page Transition for Flower Button
const flowerBtn = document.querySelector('.flower-btn');
if (flowerBtn && pageTransition) {
    flowerBtn.addEventListener('click', function(e) {
        e.preventDefault();
        const flowerUrl = this.getAttribute('href');
        
        // Trigger book flip transition
        pageTransition.classList.add('active');
        
        // Navigate after animation completes (0.8s for book flip)
        setTimeout(() => {
            window.location.href = flowerUrl;
        }, 800);
    });
}

// Page Transition for Music Button
const musicBtn = document.querySelector('.music-btn');
if (musicBtn && pageTransition) {
    musicBtn.addEventListener('click', function(e) {
        e.preventDefault();
        const musicUrl = this.getAttribute('href');
        
        // Trigger book flip transition
        pageTransition.classList.add('active');
        
        // Navigate after animation completes (0.8s for book flip)
        setTimeout(() => {
            window.location.href = musicUrl;
        }, 800);
    });
}

// Page Transition for Jersey Button
const jerseyBtn = document.querySelector('.jersey-btn');
if (jerseyBtn && pageTransition) {
    jerseyBtn.addEventListener('click', function(e) {
        e.preventDefault();
        const jerseyUrl = this.getAttribute('href');
        
        // Trigger book flip transition
        pageTransition.classList.add('active');
        
        // Navigate after animation completes (0.8s for book flip)
        setTimeout(() => {
            window.location.href = jerseyUrl;
        }, 800);
    });
}

// Page Transition for Cake Button
const cakeBtn = document.querySelector('.cake-btn');
if (cakeBtn && pageTransition) {
    cakeBtn.addEventListener('click', function(e) {
        e.preventDefault();
        const cakeUrl = this.getAttribute('href');
        
        // Trigger book flip transition
        pageTransition.classList.add('active');
        
        // Navigate after animation completes (0.8s for book flip)
        setTimeout(() => {
            window.location.href = cakeUrl;
        }, 800);
    });
}

const music = document.getElementById('birthdayMusic');
let isAudioUnlocked = false;

// 💡 ဖြတ်လမ်းနည်းလှည့်ကွက်: အသုံးပြုသူက မျက်နှာပြင်ပေါ်က Surprise ခလုတ်ကို နှိပ်လိုက်တာနဲ့ဖြစ်ဖြစ်၊ 
// သို့မဟုတ် မျက်နှာပြင်ရဲ့ ဘယ်နေရာကိုမဆို တစ်ချက်နှိပ်လိုက်တာနဲ့ အသံစနစ်ကို Browser ထဲမှာ ကြိုတင် Unlock လုပ်ထားပေးမည်။
function unlockAudio() {
    if (!isAudioUnlocked && music) {
        music.play().then(() => {
            music.pause(); // ကြိုတင်ဖွင့်ပြီး ချက်ချင်းပြန်ရပ်ထားမည် (မွေးနေ့ရောက်မှ အစကပြန်ဖွင့်ရန်)
            music.currentTime = 0;
            isAudioUnlocked = true;
            console.log("Audio unlocked successfully!");
        }).catch(err => console.log("Audio unlock interaction waiting...", err));
    }
}

// ခလုတ်နှိပ်လျှင်သော်လည်းကောင်း၊ စာမျက်နှာကို နှိပ်လျှင်သော်လည်းကောင်း အသံစနစ်ကို အလိုအလျောက် ပွင့်စေခြင်း
document.body.addEventListener('click', unlockAudio);

// ပူဖောင်းများ အလိုအလျောက် ပျံတက်စေမယ့် စနစ်
function createBalloon() {
    const container = document.getElementById('balloon-container');
    const balloon = document.createElement('div');
    balloon.classList.add('balloon');

    // ပူဖောင်း အရောင်မျိုးစုံ ရွေးချယ်ခြင်း
    const colors = ['#ff4a75', '#ffca28', '#26a69a', '#29b6f6', '#ab47bc'];
    const randomColor = colors[Math.floor(Math.random() * colors.length)];
    balloon.style.backgroundColor = randomColor;

    // ပူဖောင်း တည်နေရာနှင့် အမြန်နှုန်းကို random ပေးခြင်း
    balloon.style.left = Math.random() * 100 + 'vw';
    balloon.style.animationDuration = (Math.random() * 3 + 4) + 's'; // 4s to 7s

    container.appendChild(balloon);

    // ပျံတက်ပြီးသား ပူဖောင်းများကို ပြန်ဖျက်ပေးခြင်း (စက်မလေးအောင်)
    setTimeout(() => {
        balloon.remove();
    }, 7000);
}

// တစ်စက္ကန့်လျှင် ပူဖောင်း ၂ လုံးစီ ထွက်လာစေရန်
setInterval(createBalloon, 500);

let currentSlideIndex = 0;
const slides = document.querySelectorAll('.slide');

function showNextSlide() {
    // လက်ရှိပြနေတဲ့ ပုံကို ဖျောက်မယ်
    slides[currentSlideIndex].classList.remove('active');
    
    // နောက်တစ်ပုံကို ပြောင်းမယ် (နောက်ဆုံးပုံရောက်ရင် ပထမဆုံးပုံကို ပြန်သွားမယ်)
    currentSlideIndex = (currentSlideIndex + 1) % slides.length;
    
    // ပုံအသစ်ကို ဖော်ပြမယ်
    slides[currentSlideIndex].classList.add('active');
}

// ၃၀၀၀ မီလီစက္ကန့် (၃ စက္ကန့်) လျှင် တစ်ကြိမ် showNextSlide ကို run မယ်
setInterval(showNextSlide, 3000);

// ==========================================
// ⏱️ Countdown Timer, Alert နှင့် Fireworks စနစ်
// ==========================================

// မွေးနေ့ရက်စွဲ သတ်မှတ်ရန် (စမ်းသပ်ရန် လွန်ခဲ့သောရက်စွဲတစ်ခုခု ပြောင်းရေးနိုင်သည်)
const birthdayDate = new Date("July 3, 2026 00:00:00").getTime();
let birthdayTriggered = false; // Alert တွေ တစ်ခါပဲ တက်လာအောင် ထိန်းရန်

function updateCountdown() {
    const now = new Date().getTime();
    const timeLeft = birthdayDate - now;

    const days = Math.floor(timeLeft / (1000 * 60 * 60 * 24));
    const hours = Math.floor((timeLeft % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((timeLeft % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((timeLeft % (1000 * 60)) / 1000);

    if (timeLeft > 0) {
        document.getElementById("days").innerText = days < 10 ? "0" + days : days;
        document.getElementById("hours").innerText = hours < 10 ? "0" + hours : hours;
        document.getElementById("minutes").innerText = minutes < 10 ? "0" + minutes : minutes;
        document.getElementById("seconds").innerText = seconds < 10 ? "0" + seconds : seconds;
    } else {
        document.getElementById("days").innerText = "00";
        document.getElementById("hours").innerText = "00";
        document.getElementById("minutes").innerText = "00";
        document.getElementById("seconds").innerText = "00";
        
        // 🌟 မွေးနေ့ရောက်ရှိသွားချိန် လုပ်ဆောင်ချက်များ
        if (!birthdayTriggered) {
            birthdayTriggered = true;
            
            // တိုင်မာကို ဖျောက်ပြီး စာတန်းပြောင်းမည်
            const countdownContainer = document.querySelector(".countdown-container");
            countdownContainer.innerHTML = "<p class='birthday-arrival-text'>✨ IT'S YOUR BIRTHDAY! TODAY IS THE DAY! 🎂🎉</p>";
            
            // Confetti ပြုလုပ်မည်
            createConfetti();
            
            // မီးရှူးမီးပန်းများ စတင်ဖောက်မည်
            startFireworks();

            // 🎵 မွေးနေ့သီချင်းကို လုံးဝ Auto တန်းပွင့်စေခြင်း
            if(music) {
                music.play().catch(error => {
                    console.log("Auto-play blocked, retrying on next interaction:", error);
                    // အကယ်၍ Browser က ပိတ်ထားဆဲဖြစ်ပါက မျက်နှာပြင်ကို ထပ်မံနှိပ်လိုက်သည်နှင့် ချက်ချင်းပွင့်စေရန် လုပ်ဆောင်ခြင်း
                    document.body.addEventListener('click', () => { music.play(); }, { once: true });
                });
            }
        }
    }
}
setInterval(updateCountdown, 1000);
updateCountdown();

// 🎊 Confetti Animation
function createConfetti() {
    const colors = ['#ff4a75', '#ffca28', '#26a69a', '#29b6f6', '#ab47bc', '#ff5722', '#ffeb3b'];
    const confettiCount = 100;
    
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

// 🎆 Fireworks (မီးရှူးမီးပန်း) Engine ကုဒ်
function startFireworks() {
    const canvas = document.getElementById("fireworksCanvas");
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
            this.y += 0.1; // Gravity သက်ရောက်မှု
            this.x += this.velocity.x;
            this.y += this.velocity.y;
            this.alpha -= 0.01;
        }
    }

    function createFirework(x, y) {
        const colors = ['#ff4a75', '#ffca28', '#26a69a', '#29b6f6', '#ab47bc', '#ff5722', '#ffeb3b', '#ff4081'];
        const color = colors[Math.floor(Math.random() * colors.length)];
        for (let i = 0; i < 80; i++) {  // Double the particles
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

    // အလိုအလျောက် ပတ်ဝန်းကျင်အနှံ့ မီးရှူးမီးပန်း ဖောက်ပေးခြင်း
    setInterval(() => {
        const x = Math.random() * canvas.width;
        const y = Math.random() * (canvas.height * 0.6);
        createFirework(x, y);
    }, 400);  // Faster interval - twice as many fireworks

    animate();
}

window.addEventListener('resize', () => {
    const canvas = document.getElementById("fireworksCanvas");
    if(canvas) {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    }
});
