// Enhanced Birthday Greeting Card with Opening Animation
document.addEventListener('DOMContentLoaded', function() {
    const cardCover = document.getElementById('cardCover');
    const cardPages = document.getElementById('cardPages');
    const closeBtn = document.getElementById('closeBtn');
    const celebrationContainer = document.getElementById('celebrationContainer');

    let isCardOpen = false;

    // Open card functionality
    function openCard() {
        if (isCardOpen) return;

        isCardOpen = true;

        // Add opening animation classes
        cardCover.classList.add('opened');

        // Show the inside pages after cover starts opening
        setTimeout(() => {
            cardPages.classList.add('visible');
            closeBtn.classList.add('visible');
        }, 600);

        // Create opening celebration effect
        setTimeout(() => {
            createOpeningCelebration();
        }, 800);

        // Play opening sound effect (optional)
        playCardSound('open');
    }

    // Close card functionality
    function closeCard() {
        if (!isCardOpen) return;

        isCardOpen = false;

        // Hide inside pages first
        cardPages.classList.remove('visible');
        closeBtn.classList.remove('visible');

        // Close the cover after pages disappear
        setTimeout(() => {
            cardCover.classList.remove('opened');
        }, 300);

        // Create closing celebration effect
        setTimeout(() => {
            createClosingCelebration();
        }, 500);

        // Play closing sound effect (optional)
        playCardSound('close');
    }

    // Event listeners
    cardCover.addEventListener('click', openCard);
    cardCover.addEventListener('touchstart', function(e) {
        e.preventDefault();
        openCard();
    });

    closeBtn.addEventListener('click', closeCard);
    closeBtn.addEventListener('touchstart', function(e) {
        e.preventDefault();
        closeCard();
    });

    // Prevent scrolling when interacting with card on mobile
    document.addEventListener('touchstart', function(e) {
        if (e.target.closest('.card-wrapper')) {
            e.preventDefault();
        }
    }, { passive: false });

    // Opening celebration effect
    function createOpeningCelebration() {
        const celebrationEmojis = ['🎉', '🎊', '✨', '🎈', '🌟', '💖', '🎁', '🥳'];

        for (let i = 0; i < 12; i++) {
            const emoji = document.createElement('div');
            emoji.innerHTML = celebrationEmojis[Math.floor(Math.random() * celebrationEmojis.length)];
            emoji.style.position = 'absolute';
            emoji.style.fontSize = '2rem';
            emoji.style.left = Math.random() * 100 + '%';
            emoji.style.top = '20%';
            emoji.style.zIndex = '999';
            emoji.style.pointerEvents = 'none';
            emoji.style.animation = `celebration-rise 2s ease-out forwards`;
            emoji.style.animationDelay = (i * 0.1) + 's';

            celebrationContainer.appendChild(emoji);

            setTimeout(() => {
                if (emoji.parentNode) {
                    emoji.parentNode.removeChild(emoji);
                }
            }, 2500);
        }
    }

    // Closing celebration effect
    function createClosingCelebration() {
        const heartEmojis = ['💕', '💖', '💝', '🌈', '⭐'];

        for (let i = 0; i < 8; i++) {
            const emoji = document.createElement('div');
            emoji.innerHTML = heartEmojis[Math.floor(Math.random() * heartEmojis.length)];
            emoji.style.position = 'absolute';
            emoji.style.fontSize = '1.5rem';
            emoji.style.left = '50%';
            emoji.style.top = '50%';
            emoji.style.zIndex = '999';
            emoji.style.pointerEvents = 'none';

            const angle = (i * 45) * (Math.PI / 180);
            const distance = 80 + Math.random() * 40;
            const duration = 1.5 + Math.random() * 0.5;

            emoji.style.animation = `heart-burst ${duration}s ease-out forwards`;
            emoji.style.setProperty('--end-x', Math.cos(angle) * distance + 'px');
            emoji.style.setProperty('--end-y', Math.sin(angle) * distance + 'px');

            celebrationContainer.appendChild(emoji);

            setTimeout(() => {
                if (emoji.parentNode) {
                    emoji.parentNode.removeChild(emoji);
                }
            }, duration * 1000);
        }
    }

    // Add dynamic CSS for celebration animations
    const celebrationCSS = `
        @keyframes celebration-rise {
            0% {
                opacity: 0;
                transform: translateY(50px) scale(0);
            }
            50% {
                opacity: 1;
                transform: translateY(-100px) scale(1.2);
            }
            100% {
                opacity: 0;
                transform: translateY(-200px) scale(0.8);
            }
        }

        @keyframes heart-burst {
            0% {
                opacity: 1;
                transform: translate(-50%, -50%) scale(0);
            }
            50% {
                opacity: 1;
                transform: translate(calc(-50% + var(--end-x)), calc(-50% + var(--end-y))) scale(1.2);
            }
            100% {
                opacity: 0;
                transform: translate(calc(-50% + var(--end-x)), calc(-50% + var(--end-y))) scale(0);
            }
        }

        @keyframes sparkle-float {
            0% {
                opacity: 0;
                transform: scale(0) rotate(0deg);
            }
            50% {
                opacity: 1;
                transform: scale(1) rotate(180deg);
            }
            100% {
                opacity: 0;
                transform: scale(0) rotate(360deg);
            }
        }
    `;

    const style = document.createElement('style');
    style.textContent = celebrationCSS;
    document.head.appendChild(style);

    // Optional sound effects
    function playCardSound(type) {
        try {
            // Create different tones for open/close
            const audioContext = new (window.AudioContext || window.webkitAudioContext)();
            const oscillator = audioContext.createOscillator();
            const gainNode = audioContext.createGain();

            oscillator.connect(gainNode);
            gainNode.connect(audioContext.destination);

            if (type === 'open') {
                // Rising tone for opening
                oscillator.frequency.setValueAtTime(200, audioContext.currentTime);
                oscillator.frequency.exponentialRampToValueAtTime(400, audioContext.currentTime + 0.3);
            } else {
                // Falling tone for closing
                oscillator.frequency.setValueAtTime(400, audioContext.currentTime);
                oscillator.frequency.exponentialRampToValueAtTime(200, audioContext.currentTime + 0.2);
            }

            gainNode.gain.setValueAtTime(0.1, audioContext.currentTime);
            gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.3);

            oscillator.start(audioContext.currentTime);
            oscillator.stop(audioContext.currentTime + 0.3);
        } catch (e) {
            // Ignore audio errors
        }
    }

    // Add sparkle effect to balloons on hover (desktop only)
    if (window.innerWidth > 768) {
        const balloons = document.querySelectorAll('.balloon');
        balloons.forEach(balloon => {
            balloon.addEventListener('mouseenter', function() {
                createSparkleEffect(this);
            });
        });
    }

    function createSparkleEffect(element) {
        for (let i = 0; i < 3; i++) {
            const sparkle = document.createElement('div');
            sparkle.innerHTML = '✨';
            sparkle.style.position = 'absolute';
            sparkle.style.fontSize = '1rem';
            sparkle.style.left = '50%';
            sparkle.style.top = '50%';
            sparkle.style.pointerEvents = 'none';
            sparkle.style.animation = 'sparkle-float 1s ease-out forwards';
            sparkle.style.animationDelay = (i * 0.2) + 's';

            element.appendChild(sparkle);

            setTimeout(() => {
                if (sparkle.parentNode) {
                    sparkle.parentNode.removeChild(sparkle);
                }
            }, 1200);
        }
    }

    // Handle window resize for responsive design
    function handleResize() {
        const vh = window.innerHeight * 0.01;
        document.documentElement.style.setProperty('--vh', `${vh}px`);
    }

    window.addEventListener('resize', handleResize);
    handleResize();

    // Add keyboard accessibility
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Enter' || e.key === ' ') {
            if (e.target === cardCover && !isCardOpen) {
                e.preventDefault();
                openCard();
            } else if (e.target === closeBtn && isCardOpen) {
                e.preventDefault();
                closeCard();
            }
        }

        if (e.key === 'Escape' && isCardOpen) {
            closeCard();
        }
    });

    // Add focus styles for accessibility
    cardCover.setAttribute('tabindex', '0');
    cardCover.setAttribute('role', 'button');
    cardCover.setAttribute('aria-label', 'Open birthday card');

    closeBtn.setAttribute('aria-label', 'Close birthday card');
});