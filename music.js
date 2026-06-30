document.addEventListener("DOMContentLoaded", function() {
    const audio = document.getElementById("audio");
    const playBtn = document.getElementById("play-btn");
    const prevBtn = document.getElementById("prev-btn");
    const nextBtn = document.getElementById("next-btn");
    const vinyl = document.getElementById("vinyl");
    const vinylDisc = document.querySelector(".vinyl-disc");
    const trackTitle = document.getElementById("track-title");

    // 🎵 ကိုယ့်ရဲ့ သီချင်း List ကို ဒီမှာ နာမည်နဲ့ ဖိုင်လမ်းကြောင်း ပြောင်းပေးပါ
    const songs = [
        { title: "မွေးနေ့လက်ဆောင် By နီနီခင်ဇော်", src: "Happy birthday - Ni Ni Khin Zaw.mp3" },
        { title: "ဒီမွေးနေ့ By ဘရိုင်ယံ", src: "ဒီမွေးနေ့ - ဘရိုင်ယံ.mp3" },
        { title: "Happy Birthday By ထက်ယံ", src: "Happy Birthday - ထက်ယံ.mp3" },
        { title: "မွေးနေ့ By သိန်းတန်၊ အိုင်ရင်းဇင်မာမြင့်.mp3", src: "မွေးနေ့ - သိန်းတန်၊ အိုင်ရင်းဇင်မာမြင့်.mp3" },
        { title: "ငါ့ရဲ့ချစ်သူမွေးနေ့ By ဘန်နီဖြိုး.mp3", src: "ငါ့ရဲ့ချစ်သူမွေးနေ့ - ဘန်နီဖြိုး.mp3" }
    ];

    let songIndex = 0;

    // ကနဦး သီချင်းတင်ခြင်း
    loadSong(songs[songIndex]);

    function loadSong(song) {
        trackTitle.innerText = song.title;
        audio.src = song.src;
    }

    // --- Audio Visualizer - Vinyl Shadow Glow ---
    let audioContext, analyser, source, dataArray, bufferLength;
    let animationId = null;
    let isVisualizing = false;

    function initAudioContext() {
        if (!audioContext) {
            audioContext = new (window.AudioContext || window.webkitAudioContext)();
            analyser = audioContext.createAnalyser();
            analyser.fftSize = 64;
            bufferLength = analyser.frequencyBinCount;
            dataArray = new Uint8Array(bufferLength);
            source = audioContext.createMediaElementSource(audio);
            source.connect(analyser);
            analyser.connect(audioContext.destination);
        }
    }

    function updateShadowGlow() {
        if (!analyser) return;
        analyser.getByteFrequencyData(dataArray);

        // Calculate average frequency level
        const avg = dataArray.reduce((a, b) => a + b, 0) / bufferLength;
        const intensity = avg / 255; // 0 to 1

        // Glow size and opacity based on audio intensity
        const glowSpread = 20 + intensity * 40;
        const glowOpacity = 0.3 + intensity * 0.6;

        // Color transitions from pink to blue based on intensity
        const r = Math.round(244 - intensity * 100);
        const g = Math.round(114 + intensity * 75);
        const b = Math.round(182 + intensity * 73);

        vinylDisc.style.boxShadow = `
            0 ${8 + intensity * 10}px ${glowSpread}px rgba(${r}, ${g}, ${b}, ${glowOpacity}),
            0 0 ${15 + intensity * 30}px rgba(${r}, ${g}, ${b}, ${glowOpacity * 0.5}),
            inset 0 0 ${5 + intensity * 10}px rgba(${r}, ${g}, ${b}, ${glowOpacity * 0.3})
        `;

        animationId = requestAnimationFrame(updateShadowGlow);
    }

    function startVisualizer() {
        if (isVisualizing) return;
        isVisualizing = true;
        updateShadowGlow();
    }

    function stopVisualizer() {
        isVisualizing = false;
        if (animationId) {
            cancelAnimationFrame(animationId);
            animationId = null;
        }
        // Reset to default shadow
        vinylDisc.style.boxShadow = "0 12px 28px rgba(0,0,0,0.45)";
    }

    // Play & Pause စနစ်
    function togglePlay() {
        const playIcon = document.getElementById("play-icon");
        const pauseIcon = document.getElementById("pause-icon");
        
        if (audio.paused) {
            initAudioContext();
            audio.play();
            playIcon.style.display = "none";
            pauseIcon.style.display = "block";
            vinyl.classList.add("playing"); // Vinyl လည်ရန်
            startVisualizer();
        } else {
            audio.pause();
            playIcon.style.display = "block";
            pauseIcon.style.display = "none";
            vinyl.classList.remove("playing"); // Vinyl ရပ်ရန်
            stopVisualizer();
        }
    }

    // Next & Previous သီချင်းပြောင်းစနစ်
    function nextSong() {
        songIndex = (songIndex + 1) % songs.length;
        loadSong(songs[songIndex]);
        audio.play();
        const playIcon = document.getElementById("play-icon");
        const pauseIcon = document.getElementById("pause-icon");
        playIcon.style.display = "none";
        pauseIcon.style.display = "block";
        vinyl.classList.add("playing");
        if (!isVisualizing) startVisualizer();
    }

    function prevSong() {
        songIndex = (songIndex - 1 + songs.length) % songs.length;
        loadSong(songs[songIndex]);
        audio.play();
        const playIcon = document.getElementById("play-icon");
        const pauseIcon = document.getElementById("pause-icon");
        playIcon.style.display = "none";
        pauseIcon.style.display = "block";
        vinyl.classList.add("playing");
        if (!isVisualizing) startVisualizer();
    }

    // Progress Bar
    const progressFill = document.getElementById("progress-fill");
    const progressKnob = document.getElementById("progress-knob");
    const progressBar = document.getElementById("progress-bar");
    const currentTimeEl = document.getElementById("current-time");
    const durationEl = document.getElementById("duration");

    // Format time (seconds to MM:SS)
    function formatTime(seconds) {
        if (isNaN(seconds) || seconds < 0) return "0:00";
        const mins = Math.floor(seconds / 60);
        const secs = Math.floor(seconds % 60);
        return mins + ":" + (secs < 10 ? "0" : "") + secs;
    }

    // Update progress bar and time
    function updateProgress() {
        if (audio.duration) {
            const percent = (audio.currentTime / audio.duration) * 100;
            progressFill.style.width = percent + "%";
            progressKnob.style.left = percent + "%";
            currentTimeEl.textContent = formatTime(audio.currentTime);
        }
    }

    // Set duration when loaded
    audio.addEventListener("loadedmetadata", function() {
        durationEl.textContent = formatTime(audio.duration);
    });

    // Update progress while playing
    audio.addEventListener("timeupdate", updateProgress);

    // Click on progress bar to seek
    progressBar.addEventListener("click", function(e) {
        const rect = this.getBoundingClientRect();
        const percent = (e.clientX - rect.left) / rect.width;
        audio.currentTime = percent * audio.duration;
        updateProgress();
    });

    // Event Listeners ချိတ်ဆက်ခြင်း
    playBtn.addEventListener("click", togglePlay);
    nextBtn.addEventListener("click", nextSong);
    prevBtn.addEventListener("click", prevSong);

    // သီချင်းဆုံးသွားရင် နောက်တစ်ပုဒ် အလိုအလျောက် သွားရန်
    audio.addEventListener("ended", nextSong);
});