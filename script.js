// ===========================
// Canvas Hearts Particles
// ===========================
const canvas = document.getElementById('hearts-canvas');
if (canvas) {
    const ctx = canvas.getContext('2d');
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const hearts = [];
    const heartShapes = ['💕', '💖', '✨', '🌸'];

    class Heart {
        constructor() {
            this.x = Math.random() * canvas.width;
            this.y = Math.random() * canvas.height;
            this.size = Math.random() * 20 + 10;
            this.speedX = Math.random() * 2 - 1;
            this.speedY = Math.random() * 2 - 1;
            this.shape = heartShapes[Math.floor(Math.random() * heartShapes.length)];
            this.opacity = Math.random() * 0.5 + 0.1;
        }

        update() {
            this.x += this.speedX;
            this.y += this.speedY;

            if (this.x > canvas.width || this.x < 0) this.speedX = -this.speedX;
            if (this.y > canvas.height || this.y < 0) this.speedY = -this.speedY;
        }

        draw() {
            ctx.font = `${this.size}px Arial`;
            ctx.globalAlpha = this.opacity;
            ctx.fillText(this.shape, this.x, this.y);
        }
    }

    for (let i = 0; i < 15; i++) {
        hearts.push(new Heart());
    }

    function animateHearts() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        hearts.forEach(heart => {
            heart.update();
            heart.draw();
        });
        requestAnimationFrame(animateHearts);
    }

    animateHearts();

    window.addEventListener('resize', () => {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    });
}

// ===========================
// Quotes Carousel
// ===========================
const quoteCards = document.querySelectorAll('.quote-card');
const prevBtn = document.querySelector('.carousel-btn.prev');
const nextBtn = document.querySelector('.carousel-btn.next');
const dotsContainer = document.querySelector('.carousel-dots');

if (quoteCards.length > 0) {
    let currentQuote = 0;

    // Create dots
    quoteCards.forEach((_, index) => {
        const dot = document.createElement('div');
        dot.classList.add('dot');
        if (index === 0) dot.classList.add('active');
        dot.addEventListener('click', () => showQuote(index));
        dotsContainer.appendChild(dot);
    });

    const dots = document.querySelectorAll('.dot');

    function showQuote(index) {
        quoteCards.forEach(card => card.classList.remove('active'));
        dots.forEach(dot => dot.classList.remove('active'));

        quoteCards[index].classList.add('active');
        dots[index].classList.add('active');
        currentQuote = index;
    }

    function nextQuote() {
        currentQuote = (currentQuote + 1) % quoteCards.length;
        showQuote(currentQuote);
    }

    function prevQuote() {
        currentQuote = (currentQuote - 1 + quoteCards.length) % quoteCards.length;
        showQuote(currentQuote);
    }

    if (nextBtn) nextBtn.addEventListener('click', nextQuote);
    if (prevBtn) prevBtn.addEventListener('click', prevQuote);

    // Auto advance every 5 seconds
    setInterval(nextQuote, 5000);
}

// ===========================
// Mobile Menu Toggle
// ===========================
const menuToggle = document.querySelector('.menu-toggle');
const navLinks = document.querySelector('.nav-links');

if (menuToggle) {
    menuToggle.addEventListener('click', () => {
        navLinks.classList.toggle('active');

        // Animate hamburger
        const spans = menuToggle.querySelectorAll('span');
        if (navLinks.classList.contains('active')) {
            spans[0].style.transform = 'rotate(45deg) translateY(10px)';
            spans[1].style.opacity = '0';
            spans[2].style.transform = 'rotate(-45deg) translateY(-10px)';
        } else {
            spans[0].style.transform = '';
            spans[1].style.opacity = '';
            spans[2].style.transform = '';
        }
    });

    // Close menu on link click
    navLinks.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('active');
            menuToggle.querySelectorAll('span').forEach(span => {
                span.style.transform = '';
                span.style.opacity = '';
            });
        });
    });
}

// Form Handling
const contactForm = document.querySelector('.contact-form');

if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        alert('Merci pour votre message ! Emma vous répondra bientôt. 💕');
        contactForm.reset();
    });
}

// Service Buttons
document.querySelectorAll('.service-card .btn').forEach(btn => {
    btn.addEventListener('click', function (e) {
        const serviceName = this.parentElement.querySelector('h3').textContent;

        // Create confetti at button position
        const rect = this.getBoundingClientRect();
        createConfetti(rect.left + rect.width / 2, rect.top + rect.height / 2);

        // Small delay for visual effect
        setTimeout(() => {
            alert(`Pour ${serviceName}, contactez Emma sur Instagram ou TikTok @emmaziala 💕`);
        }, 300);
    });
});

// Smooth Scroll
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            const navbarHeight = document.querySelector('.navbar').offsetHeight;
            window.scrollTo({
                top: target.offsetTop - navbarHeight,
                behavior: 'smooth'
            });
        }
    });
});

// Navbar scroll effect
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        navbar.style.boxShadow = '0 4px 15px rgba(0,0,0,0.15)';
    } else {
        navbar.style.boxShadow = '0 2px 10px rgba(0,0,0,0.1)';
    }
});

// ===========================
// Cursor Trail Hearts
// ===========================
let lastCursorTime = 0;
document.addEventListener('mousemove', (e) => {
    const now = Date.now();
    if (now - lastCursorTime < 100) return; // Throttle
    lastCursorTime = now;

    const heart = document.createElement('div');
    heart.className = 'cursor-heart';
    heart.textContent = ['💕', '💖', '✨', '🌸'][Math.floor(Math.random() * 4)];
    heart.style.left = e.pageX + 'px';
    heart.style.top = e.pageY + 'px';
    document.body.appendChild(heart);

    setTimeout(() => heart.remove(), 2000);
});

// ===========================
// Scroll Hearts Effect
// ===========================
let lastScrollTime = 0;
window.addEventListener('scroll', () => {
    const now = Date.now();
    if (now - lastScrollTime < 300) return;
    lastScrollTime = now;

    const heart = document.createElement('div');
    heart.className = 'scroll-heart';
    heart.textContent = ['💕', '💖'][Math.floor(Math.random() * 2)];
    heart.style.right = '20px';
    heart.style.top = (window.scrollY + window.innerHeight / 2) + 'px';
    document.body.appendChild(heart);

    setTimeout(() => heart.remove(), 4000);
});

// ===========================
// Confetti Effect
// ===========================
function createConfetti(x, y) {
    const colors = ['#FFB3C6', '#FFE5EC', '#FFF9E5', '#FF8FA3'];
    const shapes = ['💕', '💖', '✨', '🌸', '💗'];

    for (let i = 0; i < 15; i++) {
        const confetti = document.createElement('div');
        confetti.style.position = 'fixed';
        confetti.style.left = x + 'px';
        confetti.style.top = y + 'px';
        confetti.textContent = shapes[Math.floor(Math.random() * shapes.length)];
        confetti.style.fontSize = '1.5rem';
        confetti.style.pointerEvents = 'none';
        confetti.style.zIndex = '9999';
        confetti.style.transition = 'all 1s ease-out';
        document.body.appendChild(confetti);

        const angle = (Math.PI * 2 * i) / 15;
        const velocity = 100 + Math.random() * 100;
        const xVel = Math.cos(angle) * velocity;
        const yVel = Math.sin(angle) * velocity;

        setTimeout(() => {
            confetti.style.transform = `translate(${xVel}px, ${yVel}px) rotate(${Math.random() * 360}deg)`;
            confetti.style.opacity = '0';
        }, 10);

        setTimeout(() => confetti.remove(), 1000);
    }
}

console.log('Emma Ziala website loaded successfully! 💕');

