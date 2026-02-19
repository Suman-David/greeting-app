/**
 * Modern Greeting App
 * Features: Name input, Greet button, Hello message, 3 random animations
 */

(function () {
    'use strict';

    const ANIMATION_DURATION = 3000; // ms - enough time for animations to complete
    const ANIMATION_TYPES = ['confetti', 'partyPopper', 'glowBurst'];

    const elements = {
        nameInput: document.getElementById('name-input'),
        greetBtn: document.getElementById('greet-btn'),
        greetingMessage: document.getElementById('greeting-message'),
        animationContainer: document.getElementById('animation-container')
    };

    /**
     * Clear any existing animations before starting a new one
     */
    function clearAnimations() {
        elements.animationContainer.innerHTML = '';
    }

    /**
     * Confetti animation - colorful pieces falling from top
     */
    function runConfetti() {
        const colors = ['#7c3aed', '#ec4899', '#f59e0b', '#10b981', '#3b82f6', '#ef4444'];
        const pieceCount = 80;

        for (let i = 0; i < pieceCount; i++) {
            const piece = document.createElement('div');
            piece.className = 'confetti-piece';
            piece.style.left = Math.random() * 100 + '%';
            piece.style.top = '-20px';
            piece.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
            piece.style.width = (Math.random() * 8 + 6) + 'px';
            piece.style.height = (Math.random() * 8 + 6) + 'px';
            piece.style.animationDuration = (Math.random() * 2 + 2.5) + 's';
            piece.style.animationDelay = (Math.random() * 0.5) + 's';
            elements.animationContainer.appendChild(piece);
        }

        setTimeout(clearAnimations, ANIMATION_DURATION);
    }

    /**
     * Party popper effect - streamers shooting from center
     */
    function runPartyPopper() {
        const colors = ['#7c3aed', '#ec4899', '#f59e0b', '#10b981'];
        const streamerCount = 40;
        const maxDist = Math.max(window.innerWidth, window.innerHeight) * 0.8;

        for (let i = 0; i < streamerCount; i++) {
            const angle = (i / streamerCount) * 360 * (Math.PI / 180);
            const dist = maxDist * (0.7 + Math.random() * 0.3);
            const tx = Math.cos(angle) * dist;
            const ty = Math.sin(angle) * dist;

            const streamer = document.createElement('div');
            streamer.className = 'party-streamer';
            streamer.style.setProperty('--tx', tx + 'px');
            streamer.style.setProperty('--ty', ty + 'px');
            streamer.style.backgroundColor = colors[i % colors.length];
            streamer.style.height = (Math.random() * 30 + 20) + 'px';
            streamer.style.animationDuration = (Math.random() * 0.5 + 2) + 's';
            elements.animationContainer.appendChild(streamer);
        }

        setTimeout(clearAnimations, ANIMATION_DURATION);
    }

    /**
     * Glowing burst - expanding glow from center
     */
    function runGlowBurst() {
        const gradientColors = ['rgba(124, 58, 237, 0.6)', 'rgba(167, 139, 250, 0.4)', 'rgba(236, 72, 153, 0.2)'];
        
        const burst = document.createElement('div');
        burst.className = 'glow-burst';
        burst.style.background = `radial-gradient(circle, ${gradientColors[0]}, ${gradientColors[1]}, ${gradientColors[2]})`;
        burst.style.animationDuration = (ANIMATION_DURATION / 1000) + 's';
        elements.animationContainer.appendChild(burst);

        setTimeout(clearAnimations, ANIMATION_DURATION);
    }

    /**
     * Run a random animation
     */
    function runRandomAnimation() {
        clearAnimations();
        const type = ANIMATION_TYPES[Math.floor(Math.random() * ANIMATION_TYPES.length)];
        
        switch (type) {
            case 'confetti':
                runConfetti();
                break;
            case 'partyPopper':
                runPartyPopper();
                break;
            case 'glowBurst':
                runGlowBurst();
                break;
        }
    }

    /**
     * Display greeting message
     */
    function displayGreeting(name) {
        const displayName = (name && name.trim()) ? name.trim() : 'there';
        elements.greetingMessage.textContent = `Hello, ${displayName}!`;
        elements.greetingMessage.style.opacity = '1';
    }

    /**
     * Handle greet button click
     */
    function handleGreet() {
        const name = elements.nameInput.value;
        displayGreeting(name);
        runRandomAnimation();
    }

    /**
     * Initialize the app
     */
    function init() {
        elements.greetBtn.addEventListener('click', handleGreet);
        
        elements.nameInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                handleGreet();
            }
        });
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
})();
