// ==================== PAGE NAVIGATION ====================
function showGifts() {
    document.getElementById('landingPage').classList.remove('active');
    document.getElementById('congratsPage').classList.add('active');
    createFallingHearts();
    
    // Show valentine question page after 4 seconds
    setTimeout(() => {
        document.getElementById('congratsPage').classList.remove('active');
        document.getElementById('valentinePage').classList.add('active');
    }, 4000);
}

function proceedToGifts() {
    document.getElementById('valentinePage').classList.remove('active');
    document.getElementById('giftsPage').classList.add('active');
}

function valentineNo() {
    document.getElementById('valentinePage').classList.remove('active');
    document.getElementById('valentineNoModal').classList.add('active');
}

function goBackToStart() {
    document.getElementById('valentineNoModal').classList.remove('active');
    document.getElementById('landingPage').classList.add('active');
}

function showBeating() {
    document.getElementById('beatingModal').classList.add('active');
}

function goBack() {
    document.getElementById('beatingModal').classList.remove('active');
    document.getElementById('landingPage').classList.add('active');
}

function goToGifts() {
    // Hide all gift pages
    document.getElementById('gift1Page').classList.remove('active');
    document.getElementById('gift2Page').classList.remove('active');
    
    // Show gifts page
    document.getElementById('giftsPage').classList.add('active');
}

function openGift(giftNumber) {
    // Hide gifts page
    document.getElementById('giftsPage').classList.remove('active');
    
    // Show selected gift
    document.getElementById('gift' + giftNumber + 'Page').classList.add('active');
}

// ==================== FALLING HEARTS ANIMATION ====================
function createFallingHearts() {
    const body = document.body;
    
    for (let i = 0; i < 20; i++) {
        setTimeout(() => {
            const heart = document.createElement('div');
            heart.style.position = 'fixed';
            heart.style.left = Math.random() * 100 + '%';
            heart.style.top = '-30px';
            heart.style.fontSize = Math.random() * 20 + 20 + 'px';
            heart.style.color = 'white';
            heart.style.pointerEvents = 'none';
            heart.style.zIndex = '5000';
            heart.textContent = '❤️';
            
            body.appendChild(heart);
            
            const startX = parseFloat(heart.style.left);
            const duration = 3000 + Math.random() * 2000;
            const xMove = (Math.random() - 0.5) * 200;
            const startTime = Date.now();
            
            function animate() {
                const elapsed = Date.now() - startTime;
                const progress = elapsed / duration;
                
                if (progress < 1) {
                    const top = (progress * 110) + 'vh';
                    const left = startX + (xMove * progress);
                    const rotation = progress * 360;
                    const opacity = 1 - progress;
                    
                    heart.style.top = top;
                    heart.style.left = left + '%';
                    heart.style.transform = `rotate(${rotation}deg)`;
                    heart.style.opacity = opacity;
                    
                    requestAnimationFrame(animate);
                } else {
                    heart.remove();
                }
            }
            
            animate();
        }, i * 100);
    }
}

// ==================== CONFETTI ANIMATION ====================
function createConfetti() {
    const confettiElement = document.querySelector('.confetti');
    if (!confettiElement) return;

    for (let i = 0; i < 30; i++) {
        const confetti = document.createElement('div');
        confetti.style.position = 'absolute';
        confetti.style.left = Math.random() * 100 + '%';
        confetti.style.top = '-10px';
        confetti.style.width = '10px';
        confetti.style.height = '10px';
        confetti.style.backgroundColor = ['#1e90ff', '#00bfff', '#b3d9ff'][Math.floor(Math.random() * 3)];
        confetti.style.borderRadius = '50%';
        confetti.style.zIndex = '10';
        confetti.style.pointerEvents = 'none';

        confettiElement.appendChild(confetti);

        const startX = parseFloat(confetti.style.left);
        const duration = 3000 + Math.random() * 2000;
        const xMove = (Math.random() - 0.5) * 200;

        const startTime = Date.now();

        function animate() {
            const elapsed = Date.now() - startTime;
            const progress = elapsed / duration;

            if (progress < 1) {
                const top = (progress * 100) + '%';
                const left = startX + (xMove * progress);
                const rotation = progress * 360;

                confetti.style.top = top;
                confetti.style.left = left + '%';
                confetti.style.transform = `rotate(${rotation}deg)`;
                confetti.style.opacity = 1 - progress;

                requestAnimationFrame(animate);
            } else {
                confetti.remove();
            }
        }

        animate();
    }
}

// Trigger confetti when gift 1 page is shown
const originalOpenGift = window.openGift;
window.openGift = function(giftNumber) {
    originalOpenGift.call(this, giftNumber);
    if (giftNumber === 1) {
        setTimeout(createConfetti, 300);
    }
};

// ==================== SMOOTH SCROLL BEHAVIOR ====================
document.addEventListener('DOMContentLoaded', function() {
    // Add smooth scroll behavior
    document.documentElement.style.scrollBehavior = 'smooth';

    // Add click animations to buttons
    const buttons = document.querySelectorAll('.btn');
    buttons.forEach(button => {
        button.addEventListener('click', function(e) {
            const ripple = document.createElement('span');
            const rect = this.getBoundingClientRect();
            const size = Math.max(rect.width, rect.height);
            const x = e.clientX - rect.left - size / 2;
            const y = e.clientY - rect.top - size / 2;

            ripple.style.width = ripple.style.height = size + 'px';
            ripple.style.left = x + 'px';
            ripple.style.top = y + 'px';
            ripple.classList.add('ripple');

            // Add ripple styles
            if (!document.querySelector('style[data-ripple]')) {
                const style = document.createElement('style');
                style.setAttribute('data-ripple', 'true');
                style.innerHTML = `
                    .btn {
                        position: relative;
                        overflow: hidden;
                    }
                    .ripple {
                        position: absolute;
                        border-radius: 50%;
                        background: rgba(255, 255, 255, 0.5);
                        transform: scale(0);
                        animation: rippleEffect 0.6s ease-out;
                        pointer-events: none;
                    }
                    @keyframes rippleEffect {
                        to {
                            transform: scale(4);
                            opacity: 0;
                        }
                    }
                `;
                document.head.appendChild(style);
            }

            this.appendChild(ripple);
            setTimeout(() => ripple.remove(), 600);
        });
    });
});

// ==================== KEYBOARD SHORTCUTS ====================
document.addEventListener('keydown', function(e) {
    // Press 'Escape' to go back
    if (e.key === 'Escape') {
        const modal = document.getElementById('beatingModal');
        if (modal.classList.contains('active')) {
            modal.classList.remove('active');
            document.getElementById('landingPage').classList.add('active');
        } else if (document.getElementById('gift1Page').classList.contains('active') ||
                   document.getElementById('gift2Page').classList.contains('active') ||
                   document.getElementById('gift3Page').classList.contains('active')) {
            goToGifts();
        }
    }
});

// ==================== PARALLAX EFFECT ====================
document.addEventListener('mousemove', function(e) {
    const giftBox = document.querySelector('.gift-box');
    if (giftBox && document.getElementById('landingPage').classList.contains('active')) {
        const mouseX = (e.clientX / window.innerWidth) * 20 - 10;
        const mouseY = (e.clientY / window.innerHeight) * 20 - 10;
        giftBox.style.transform = `perspective(1000px) rotateX(${mouseY}deg) rotateY(${mouseX}deg)`;
    }
});

// ==================== EASTER EGG ====================
let clickCount = 0;
document.addEventListener('click', function(e) {
    if (e.target.closest('.gift-box')) {
        clickCount++;
        if (clickCount === 5) {
            createHeartExplosion(e.pageX, e.pageY);
            clickCount = 0;
        }
    }
});

function createHeartExplosion(x, y) {
    const heartCount = 15;
    for (let i = 0; i < heartCount; i++) {
        const heart = document.createElement('div');
        heart.innerHTML = '💙';
        heart.style.position = 'fixed';
        heart.style.left = x + 'px';
        heart.style.top = y + 'px';
        heart.style.fontSize = '2rem';
        heart.style.pointerEvents = 'none';
        heart.style.zIndex = '9999';

        const angle = (i / heartCount) * Math.PI * 2;
        const velocity = 5 + Math.random() * 5;
        const vx = Math.cos(angle) * velocity;
        const vy = Math.sin(angle) * velocity;

        document.body.appendChild(heart);

        let posX = x;
        let posY = y;
        let velX = vx;
        let velY = vy;

        function animate() {
            posX += velX;
            posY += velY;
            velY += 0.2; // gravity

            heart.style.left = posX + 'px';
            heart.style.top = posY + 'px';
            heart.style.opacity = Math.max(0, 1 - (Date.now() - startTime) / 2000);

            if ((Date.now() - startTime) < 2000) {
                requestAnimationFrame(animate);
            } else {
                heart.remove();
            }
        }

        const startTime = Date.now();
        animate();
    }
}

// ==================== CONSOLE EASTER EGG ====================
console.log('%c💙 Happy Valentine\'s Day, Pranay! 💙', 'font-size: 20px; color: #1e90ff; font-weight: bold;');
console.log('%cThis beautiful website was created with love by Joanna', 'font-size: 14px; color: #00bfff;');
console.log('%cPress Escape to go back at any time!', 'font-size: 12px; color: #b3d9ff;');
