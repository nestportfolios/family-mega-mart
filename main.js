// Mega-Mart Interactive Scripts

// Hero Slider
const slider = document.getElementById('heroSlider');
let currentSlide = 0;
const totalSlides = 3;

function nextSlide() {
    currentSlide = (currentSlide + 1) % totalSlides;
    slider.style.transform = `translateX(-${currentSlide * (100 / totalSlides)}%)`;
}

// Auto-advance slider every 5 seconds
let sliderInterval = setInterval(nextSlide, 5000);

// Touch Support for Slider
let touchStartX = 0;
let touchEndX = 0;

slider.addEventListener('touchstart', e => {
    touchStartX = e.changedTouches[0].screenX;
}, {passive: true});

slider.addEventListener('touchend', e => {
    touchEndX = e.changedTouches[0].screenX;
    handleGesture();
}, {passive: true});

function handleGesture() {
    if (touchEndX < touchStartX - 50) {
        nextSlide();
        resetInterval();
    }
    if (touchEndX > touchStartX + 50) {
        currentSlide = (currentSlide - 1 + totalSlides) % totalSlides;
        slider.style.transform = `translateX(-${currentSlide * (100 / totalSlides)}%)`;
        resetInterval();
    }
}

function resetInterval() {
    clearInterval(sliderInterval);
    sliderInterval = setInterval(nextSlide, 5000);
}

// Smooth scroll for navigation links
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', (e) => {
        if (link.getAttribute('href').startsWith('#')) {
            e.preventDefault();
            const targetId = link.getAttribute('href').substring(1);
            const targetElement = document.getElementById(targetId);
            if (targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 80,
                    behavior: 'smooth'
                });
                
                // Update active state
                document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));
                link.classList.add('active');
            }
        }
    });
});

// Intersection Observer for active nav state on scroll
const observerOptions = {
    threshold: 0.5
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const id = entry.target.getAttribute('id');
            document.querySelectorAll('.nav-link').forEach(link => {
                link.classList.toggle('active', link.getAttribute('href') === `#${id}`);
            });
        }
    });
}, observerOptions);

document.querySelectorAll('section[id]').forEach(section => {
    observer.observe(section);
});

// Department Modal Gallery Logic
const deptGalleries = {
    "Baby": ["assets/deparments/inside/baby1.jpeg", "assets/deparments/inside/baby2.jpeg"],
    "Beauty": ["assets/deparments/inside/beauty1.jpeg", "assets/deparments/inside/beauty2.jpeg"],
    "Dairy & Eggs": ["assets/deparments/inside/dairy and egs1.jpeg", "assets/deparments/inside/dairyeggs2.jpeg"],
    "Personal Care": ["assets/deparments/inside/personal care.jpeg"]
};

const modal = document.getElementById('deptModal');
const modalTitle = document.getElementById('modalTitle');
const galleryGrid = document.getElementById('galleryGrid');
const closeModal = document.querySelector('.modal-close');

document.querySelectorAll('.dept-card').forEach(card => {
    card.addEventListener('click', () => {
        const deptName = card.querySelector('.dept-name').textContent;
        const images = deptGalleries[deptName];

        if (images && images.length > 0) {
            modalTitle.textContent = deptName;
            galleryGrid.innerHTML = '';
            
            images.forEach(src => {
                const img = document.createElement('img');
                img.src = src;
                img.className = 'gallery-item';
                galleryGrid.appendChild(img);
            });

            modal.classList.add('active');
            modal.style.display = 'flex';
            document.body.style.overflow = 'hidden'; // Prevent scroll
        }
    });
});

closeModal.addEventListener('click', () => {
    modal.classList.remove('active');
    setTimeout(() => { modal.style.display = 'none'; }, 500);
    document.body.style.overflow = 'auto';
});

// Mobile Menu Toggle
const mobileMenu = document.getElementById('mobile-menu');
const navLinks = document.querySelector('.nav-links');

mobileMenu.addEventListener('click', () => {
    mobileMenu.classList.toggle('active');
    navLinks.classList.toggle('active');
});

// Close mobile menu when a link is clicked
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
        mobileMenu.classList.remove('active');
        navLinks.classList.remove('active');
    });
});
