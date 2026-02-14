const envelope = document.querySelector('.envelope');
const heartSeal = document.querySelector('.heart-seal');
const mainMessage = document.getElementById('main-message');
const celebrationContainer = document.getElementById('celebration');
const floatingHeartsContainer = document.getElementById('floating-hearts');

let autoCloseTimer;

// Toggle envelope on click (for mobile support)
envelope.addEventListener('click', (e) => {
    if (e.target.closest('.card-body')) return; // Don't close if interacting with card content

    const isOpen = envelope.classList.contains('open');

    if (!isOpen) {
        envelope.classList.add('open');

        // Trigger celebration automatically on open!
        setTimeout(() => {
            for (let i = 0; i < 50; i++) {
                createConfetti();
            }
        }, 1500); // Trigger as card emerges

        // Handle auto-close timer
        clearTimeout(autoCloseTimer);
        autoCloseTimer = setTimeout(() => {
            envelope.classList.remove('open');
        }, 30000);
    } else {
        // Toggle close logic
        envelope.classList.remove('open');
        clearTimeout(autoCloseTimer);
    }
});

// Close when clicking anywhere else on the screen
document.addEventListener('click', (e) => {
    if (!envelope.contains(e.target) && envelope.classList.contains('open')) {
        envelope.classList.remove('open');
        clearTimeout(autoCloseTimer);
    }
});

// Floating Hearts Background
function createFloatingHeart() {
    const heart = document.createElement('div');
    heart.classList.add('floating-heart');
    heart.innerHTML = '❤️';
    heart.style.left = Math.random() * 100 + 'vw';
    heart.style.fontSize = (Math.random() * 20 + 10) + 'px';
    heart.style.animationDuration = (Math.random() * 5 + 5) + 's';
    heart.style.opacity = Math.random();
    floatingHeartsContainer.appendChild(heart);

    setTimeout(() => {
        heart.remove();
    }, 10000);
}

setInterval(createFloatingHeart, 500);

function createConfetti() {
    const confetti = document.createElement('div');
    confetti.classList.add('confetti');
    confetti.style.left = Math.random() * 100 + 'vw';
    confetti.style.backgroundColor = ['#ff4d6d', '#ff8fa3', '#ffc3a0', '#ffffff'][Math.floor(Math.random() * 4)];
    confetti.style.transform = `rotate(${Math.random() * 360}deg)`;

    // Random shapes
    if (Math.random() > 0.5) {
        confetti.style.borderRadius = '50%';
    }

    celebrationContainer.appendChild(confetti);

    setTimeout(() => {
        confetti.remove();
    }, 3000);
}
