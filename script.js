const slides = document.querySelectorAll('.slide');
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');
const slideNumber = document.getElementById('slideNumber');
const progressBar = document.getElementById('progressBar');

// Load state from localStorage or default to 0
let currentSlide = parseInt(localStorage.getItem('currentSlide')) || 0;

// Security check: ensure currentSlide is within bounds
if (currentSlide >= slides.length) {
    currentSlide = 0;
}

function updateSlides() {
    slides.forEach((slide, index) => {
        slide.classList.remove('active', 'prev');
        
        if (index === currentSlide) {
            slide.classList.add('active');
        } else if (index < currentSlide) {
            slide.classList.add('prev');
        }
    });

    // Save current slide to localStorage
    localStorage.setItem('currentSlide', currentSlide);

    // Update Progress UI
    const progress = ((currentSlide + 1) / slides.length) * 100;
    progressBar.style.width = `${progress}%`;
    
    const currentNum = (currentSlide + 1).toString().padStart(2, '0');
    const totalNum = slides.length.toString().padStart(2, '0');
    slideNumber.textContent = `${currentNum} // ${totalNum}`;

    // Disable buttons at boundaries
    prevBtn.disabled = currentSlide === 0;
    nextBtn.disabled = currentSlide === slides.length - 1;
    
    // Auto-scroll slide content to top when changing
    const activeSlide = document.querySelector('.slide.active');
    if (activeSlide) activeSlide.scrollTop = 0;
}

function nextSlide() {
    if (currentSlide < slides.length - 1) {
        currentSlide++;
        updateSlides();
    }
}

function prevSlide() {
    if (currentSlide > 0) {
        currentSlide--;
        updateSlides();
    }
}

// Event Listeners
nextBtn.addEventListener('click', nextSlide);
prevBtn.addEventListener('click', prevSlide);

document.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight' || e.key === ' ' || e.key === 'Enter') {
        nextSlide();
    } else if (e.key === 'ArrowLeft' || e.key === 'Backspace') {
        prevSlide();
    }
});

// Initialize
updateSlides();
console.log("System initialized // State Restored // Current Slide: " + currentSlide);
