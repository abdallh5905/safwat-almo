// Mobile Navigation Toggle
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

if (hamburger && navMenu) {
    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
    });

    // Close mobile menu when clicking on a link
    document.querySelectorAll('.nav-menu a').forEach(link => {
        link.addEventListener('click', () => {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
        });
    });
}

// Smooth scrolling for navigation links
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

// Header hide/show on scroll
(function() {
    const header = document.querySelector('.header');
    if (!header) return;

    let lastScrollY = window.scrollY;

    const applyHeaderState = () => {
        const currentScrollY = window.scrollY;

        if (currentScrollY < 100) {
            header.classList.remove('hidden');
        } else if (currentScrollY > lastScrollY) {
            header.classList.add('hidden');
        } else {
            header.classList.remove('hidden');
        }

        lastScrollY = currentScrollY;
    };

    window.addEventListener('scroll', applyHeaderState);
    window.addEventListener('load', applyHeaderState);
})();

// Animate elements on scroll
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

// Observe all cards and sections
document.querySelectorAll('.feature-card, .service-card, .trip-card, .hotel-card, .bus-card, .gallery-item').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(el);
});

// Gallery lightbox effect
document.querySelectorAll('.gallery-item img').forEach(img => {
    img.addEventListener('click', () => {
        const lightbox = document.createElement('div');
        lightbox.className = 'lightbox';
        lightbox.style.cssText = `
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: rgba(0,0,0,0.9);
            display: flex;
            align-items: center;
            justify-content: center;
            z-index: 10000;
            cursor: pointer;
        `;

        const lightboxImg = document.createElement('img');
        lightboxImg.src = img.src;
        lightboxImg.style.cssText = `
            max-width: 90%;
            max-height: 90%;
            object-fit: contain;
            border-radius: 10px;
        `;

        lightbox.appendChild(lightboxImg);
        document.body.appendChild(lightbox);

        lightbox.addEventListener('click', () => {
            document.body.removeChild(lightbox);
        });

        document.addEventListener('keydown', function escapeHandler(e) {
            if (e.key === 'Escape') {
                if (document.body.contains(lightbox)) {
                    document.body.removeChild(lightbox);
                }
                document.removeEventListener('keydown', escapeHandler);
            }
        });
    });
});

// Add hover effects to buttons
document.querySelectorAll('.btn').forEach(btn => {
    btn.addEventListener('mouseenter', () => {
        btn.style.transform = 'translateY(-2px)';
    });

    btn.addEventListener('mouseleave', () => {
        btn.style.transform = 'translateY(0)';
    });
});

// Add loading animation
window.addEventListener('load', () => {
    document.body.classList.add('loaded');
});

// Add ripple effect to buttons
document.querySelectorAll('.btn').forEach(button => {
    button.addEventListener('click', function(e) {
        const ripple = document.createElement('span');
        const rect = this.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height);
        const x = e.clientX - rect.left - size / 2;
        const y = e.clientY - rect.top - size / 2;

        ripple.style.cssText = `
            position: absolute;
            width: ${size}px;
            height: ${size}px;
            left: ${x}px;
            top: ${y}px;
            background: rgba(255,255,255,0.3);
            border-radius: 50%;
            transform: scale(0);
            animation: ripple 0.6s linear;
            pointer-events: none;
        `;

        this.style.position = 'relative';
        this.style.overflow = 'hidden';
        this.appendChild(ripple);

        setTimeout(() => {
            ripple.remove();
        }, 600);
    });
});

// Add ripple animation CSS
const style = document.createElement('style');
style.textContent = `
    @keyframes ripple {
        to {
            transform: scale(4);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// Counter Functionality
const decreaseBtn = document.getElementById('decreaseBtn');
const increaseBtn = document.getElementById('increaseBtn');
const counterValue = document.getElementById('counterValue');
const numPeopleInput = document.getElementById('numPeople');

if (decreaseBtn && increaseBtn && counterValue && numPeopleInput) {
    let count = 1;
    const maxCount = 50;
    const minCount = 1;

    decreaseBtn.addEventListener('click', () => {
        if (count > minCount) {
            count--;
            counterValue.textContent = count;
            numPeopleInput.value = count;
            updateCounterLabel();
        }
    });

    increaseBtn.addEventListener('click', () => {
        if (count < maxCount) {
            count++;
            counterValue.textContent = count;
            numPeopleInput.value = count;
            updateCounterLabel();
        }
    });

    function updateCounterLabel() {
        const label = document.querySelector('.counter-label');
        if (label) {
            label.textContent = count === 1 ? 'شخص' : 'أشخاص';
        }
    }
}

// Booking Strip Form
const bookingForm = document.getElementById('bookingForm');

if (bookingForm) {
    const travelDate = document.getElementById('travelDate');
    if (travelDate) {
        const today = new Date().toISOString().split('T')[0];
        travelDate.setAttribute('min', today);
    }

    bookingForm.addEventListener('submit', function(e) {
        e.preventDefault();

        const numPeople = document.getElementById('numPeople').value;
        const travelDateValue = document.getElementById('travelDate').value;
        const tripType = document.querySelector('input[name="tripType"]:checked');

        if (!numPeople || !travelDateValue || !tripType) {
            alert('يرجى ملء جميع الخانات');
            return;
        }

        const dateObj = new Date(travelDateValue);
        const formattedDate = dateObj.toLocaleDateString('ar-SA', {
            year: 'numeric',
            month: 'long',
            day: 'numeric'
        });

        const message = `مرحباً، أريد حجز رحلة:

👥 عدد الأفراد: ${numPeople}
📅 ميعاد الذهاب: ${formattedDate}
🚌 نوع الرحلة: ${tripType.value}

أرجو التأكيد والتفاصيل`;

        const whatsappUrl = `https://wa.me/+966540595817?text=${encodeURIComponent(message)}`;
        window.open(whatsappUrl, '_blank');
    });
}

// Trips Slider
(function() {
    const track = document.getElementById('tripsTrack');
    const prevBtn = document.getElementById('tripsPrev');
    const nextBtn = document.getElementById('tripsNext');
    const dotsContainer = document.getElementById('tripsDots');

    if (!track || !prevBtn || !nextBtn || !dotsContainer) return;

    const cards = track.querySelectorAll('.trip-card');
    let currentIndex = 0;
    const totalCards = cards.length;
    let autoSlide;

    function getVisibleCards() {
        const w = window.innerWidth;
        if (w <= 576) return 1;
        if (w <= 900) return 2;
        return 3;
    }

    function getMaxIndex() {
        const visible = getVisibleCards();
        return Math.max(0, totalCards - visible);
    }

    function slide() {
        const cardWidth = cards[0].offsetWidth + 20;
        track.style.transform = 'translateX(' + (currentIndex * cardWidth) + 'px)';
        updateDots();
    }

    function updateDots() {
        dotsContainer.innerHTML = '';
        const maxIdx = getMaxIndex() + 1;
        for (let i = 0; i < maxIdx; i++) {
            const dot = document.createElement('span');
            dot.className = 'slider-dot' + (i === currentIndex ? ' active' : '');
            dot.addEventListener('click', () => { currentIndex = i; slide(); resetAutoSlide(); });
            dotsContainer.appendChild(dot);
        }
    }

    function nextSlide() {
        if (currentIndex < getMaxIndex()) {
            currentIndex++;
        } else {
            currentIndex = 0;
        }
        slide();
    }

    function prevSlide() {
        if (currentIndex > 0) {
            currentIndex--;
        } else {
            currentIndex = getMaxIndex();
        }
        slide();
    }

    function startAutoSlide() {
        autoSlide = setInterval(nextSlide, 3000);
    }

    function resetAutoSlide() {
        clearInterval(autoSlide);
        startAutoSlide();
    }

    prevBtn.addEventListener('click', () => { prevSlide(); resetAutoSlide(); });
    nextBtn.addEventListener('click', () => { nextSlide(); resetAutoSlide(); });

    slide();
    startAutoSlide();

    track.addEventListener('mouseenter', () => clearInterval(autoSlide));
    track.addEventListener('mouseleave', startAutoSlide);

    window.addEventListener('resize', () => {
        if (currentIndex > getMaxIndex()) currentIndex = getMaxIndex();
        slide();
    });
})();
