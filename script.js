document.addEventListener('DOMContentLoaded', () => {

    // 1. UNLOCK GATEWAY / PRELOADER ACTION
    const unlockBtn = document.getElementById('unlock-btn');
    const preloader = document.getElementById('preloader');
    const mainContent = document.getElementById('main-content');
    const bgMusic = document.getElementById('bg-music');
    const audioToggle = document.getElementById('audio-toggle');
    const audioStatus = audioToggle.querySelector('.audio-status');

    let audioPlaying = false;

    unlockBtn.addEventListener('click', () => {
        // Fade out preloader elegantly
        preloader.style.opacity = '0';
        preloader.style.transform = 'scale(1.05)';
        
        setTimeout(() => {
            preloader.classList.add('hidden');
            mainContent.classList.remove('hidden');
            
            // Auto play audio cleanly if permission allowed
            playMusic();
            
            // Trigger scroll animation for hero entry elements
            document.querySelector('.hero-title').style.opacity = '1';
        }, 1000);
    });

    function playMusic() {
        bgMusic.play().then(() => {
            audioPlaying = true;
            audioStatus.textContent = "Mute Audio";
            audioToggle.classList.add('playing');
        }).catch(err => {
            console.log("Autoplay blocked. User action needed for audio.");
        });
    }

    // Audio Controller Button Toggle
    audioToggle.addEventListener('click', () => {
        if (audioPlaying) {
            bgMusic.pause();
            audioStatus.textContent = "Play Audio";
            audioPlaying = false;
        } else {
            bgMusic.play();
            audioStatus.textContent = "Mute Audio";
            audioPlaying = true;
        }
    });

    // 2. SCROLL TRIGGER REVEAL (ELEGANT ELEMENT FADE-IN)
    const revealItems = document.querySelectorAll('.scroll-reveal');
    
    const revealOnScroll = () => {
        const triggerBottom = window.innerHeight * 0.85;
        
        revealItems.forEach(item => {
            const itemTop = item.getBoundingClientRect().top;
            if (itemTop < triggerBottom) {
                item.classList.add('visible');
            }
        });
    };

    window.addEventListener('scroll', revealOnScroll);
    // Call once initially in case some elements are in view
    revealOnScroll();

    // 3. 3D BENTO GRID TILT INTERACTION
    const tiltCards = document.querySelectorAll('.tilt-card');

    tiltCards.forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left; // x coordinate inside the element
            const y = e.clientY - rect.top;  // y coordinate inside the element
            
            // Calculate tilt angle based on mouse positions
            const midX = rect.width / 2;
            const midY = rect.height / 2;
            
            // Max tilt angle 10 degrees
            const tiltX = ((y - midY) / midY) * -8;
            const tiltY = ((x - midX) / midX) * 8;
            
            card.style.transform = `perspective(1000px) rotateX(${tiltX}deg) rotateY(${tiltY}deg) scale3d(1.02, 1.02, 1.02)`;
            
            // Dynamic glow positioning
            card.style.setProperty('--x', `${(x / rect.width) * 100}%`);
            card.style.setProperty('--y', `${(y / rect.height) * 100}%`);
        });

        card.addEventListener('mouseleave', () => {
            // Smoothly reset transformations on leave
            card.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)';
        });
    });

    // 4. GRAND FINALE VIRTUAL GIFT UNWRAP & CANVAS CONFETTI
    const giftBox = document.getElementById('gift-box');
    const letterModal = document.getElementById('letter-modal');
    const closeLetterBtn = document.getElementById('close-letter-btn');
    const canvas = document.getElementById('confetti-canvas');
    const ctx = canvas.getContext('2d');

    let confettiActive = false;
    let pieces = [];
    const colors = ['#d4a359', '#f1c27d', '#ffffff', '#22252a'];

    giftBox.addEventListener('click', () => {
        giftBox.classList.add('opened');
        
        setTimeout(() => {
            letterModal.classList.remove('hidden');
            initConfetti();
        }, 600);
    });

    closeLetterBtn.addEventListener('click', () => {
        letterModal.classList.add('hidden');
        giftBox.classList.remove('opened');
        confettiActive = false;
    });

    // Simple Luxury Confetti Canvas Engine
    function initConfetti() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
        pieces = [];
        confettiActive = true;

        for (let i = 0; i < 120; i++) {
            pieces.push({
                x: Math.random() * canvas.width,
                y: Math.random() * canvas.height - canvas.height,
                rotation: Math.random() * 360,
                speed: 2 + Math.random() * 4,
                r: 4 + Math.random() * 4,
                color: colors[Math.floor(Math.random() * colors.length)],
                opacity: 0.8 + Math.random() * 0.2
            });
        }
        
        if (confettiActive) {
            requestAnimationFrame(updateConfetti);
        }
    }

    function updateConfetti() {
        if (!confettiActive) return;
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        pieces.forEach(p => {
            p.y += p.speed;
            p.rotation += 1;
            
            if (p.y > canvas.height) {
                p.y = -20;
                p.x = Math.random() * canvas.width;
            }

            ctx.save();
            ctx.translate(p.x, p.y);
            ctx.rotate(p.rotation * Math.PI / 180);
            ctx.fillStyle = p.color;
            ctx.globalAlpha = p.opacity;
            ctx.fillRect(-p.r, -p.r, p.r * 2, p.r * 2);
            ctx.restore();
        });

        requestAnimationFrame(updateConfetti);
    }

    window.addEventListener('resize', () => {
        if (confettiActive) {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
        }
    });

});