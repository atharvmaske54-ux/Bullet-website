const canvas = document.getElementById("hero-canvas");
const context = canvas.getContext("2d");
const textOverlay = document.getElementById("overlay-text");

// The total number of frames in our sequence
const frameCount = 240;
const currentFrame = index => (
    `ezgif-frame-${index.toString().padStart(3, '0')}.jpg`
);

const images = [];
const imageObj = {
    frame: 0
};

// --- Preload Images ---
// Load all images into memory for seamless, lag-free rendering on scroll
for (let i = 1; i <= frameCount; i++) {
    const img = new Image();
    img.src = currentFrame(i);
    images.push(img);
}

// Draw the first frame as soon as it's loaded
images[0].onload = render;

// --- Canvas Sizing & Rendering ---
function updateCanvasSize() {
    if (!canvas) return;
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    render(); 
}

window.addEventListener('resize', updateCanvasSize);
updateCanvasSize();

function render() {
    if (!images[imageObj.frame] || !context) return;
    
    // Clear canvas before drawing (fill with black to match theme)
    context.fillStyle = "#000000";
    context.fillRect(0, 0, canvas.width, canvas.height);
    
    const img = images[imageObj.frame];
    
    // Make sure the image is fully loaded before trying to draw it
    if (img.complete) {
        const canvasRatio = canvas.width / canvas.height;
        const imgRatio = img.width / img.height;
        
        let drawWidth = canvas.width;
        let drawHeight = canvas.height;
        let drawX = 0;
        let drawY = 0;

        if (canvasRatio > imgRatio) {
            // Canvas is wider than image aspect ratio, match width and crop height
            drawHeight = canvas.width / imgRatio;
            drawY = (canvas.height - drawHeight) / 2;
        } else {
            // Canvas is taller than image aspect ratio, match height and crop width
            drawWidth = canvas.height * imgRatio;
            drawX = (canvas.width - drawWidth) / 2;
        }

        // Draw image smoothly centered
        context.drawImage(img, drawX, drawY, drawWidth, drawHeight);
    }
}

// --- Scroll Animation Handling ---
window.addEventListener('scroll', () => {
    const html = document.documentElement;
    const heroSection = document.querySelector('.hero-section');
    if (!heroSection) return;
    
    // Maximum scrollable distance for the hero section
    const scrollableHeight = heroSection.scrollHeight - window.innerHeight;
    
    // Current scroll progress mapped to a fraction between 0 and 1
    let scrollFraction = html.scrollTop / scrollableHeight;
    
    // Clamp fraction to [0, 1] bounds
    if (scrollFraction > 1) scrollFraction = 1;
    if (scrollFraction < 0) scrollFraction = 0;
    
    // Map scroll progress directly to the correct frame index
    const frameIndex = Math.min(
        frameCount - 1,
        Math.floor(scrollFraction * frameCount)
    );
    
    // Use requestAnimationFrame for smooth cinematic feel
    requestAnimationFrame(() => {
        // 1. Update and render canvas frame
        if (imageObj.frame !== frameIndex) {
            imageObj.frame = frameIndex;
            render();
        }
        
        // 2. Animate the Text Overlay
        // The text should fade out in the first 25% of the scroll journey
        const fadeOutPoint = 0.25;
        
        if (textOverlay) {
            if (scrollFraction <= fadeOutPoint) {
                // Calculate opacity from 1 to 0
                const opacity = 1 - (scrollFraction / fadeOutPoint);
                textOverlay.style.opacity = Math.max(0, opacity);
                
                // Add a subtle parallax float-up effect to the text as it fades
                const yOffset = scrollFraction * 150; // moves up by up to 150px
                textOverlay.style.transform = `translate(-50%, calc(-50% - ${yOffset}px))`;
            } else {
                // Fully hide text after 25%
                textOverlay.style.opacity = 0;
            }
        }
    });
});

// --- Scroll Reveal Intersections ---
document.addEventListener("DOMContentLoaded", function() {
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.15
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');
                // We only want to animate it once
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    document.querySelectorAll('.reveal-on-scroll').forEach(element => {
        observer.observe(element);
    });
});
