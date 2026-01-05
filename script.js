document.addEventListener('DOMContentLoaded', () => {
    // 1. Mobile Menu Toggle
    const mobileMenuBtn = document.getElementById('mobile-menu');
    const navContainer = document.getElementById('nav-container');

    mobileMenuBtn.addEventListener('click', () => {
        navContainer.classList.toggle('mobile-active');
    });

    // 2. Smooth Scrolling
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                window.scrollTo({
                    top: target.offsetTop - 90,
                    behavior: 'smooth'
                });
                // Close menu after clicking link on mobile
                navContainer.classList.remove('mobile-active');
            }
        });
    });

    // 3. Product Image Slideshow (2 Seconds)
    function startSlideshow() {
        const cards = document.querySelectorAll('.product-item-card');
        cards.forEach(card => {
            const slides = card.querySelectorAll('.slide');
            if (slides.length > 1) {
                let current = 0;
                setInterval(() => {
                    slides[current].classList.remove('active');
                    current = (current + 1) % slides.length;
                    slides[current].classList.add('active');
                }, 2000);
            }
        });
    }
    
    startSlideshow();
});
