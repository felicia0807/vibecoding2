// Page Load Animation Sequence
function initializePageAnimations() {
    // Header animation
    anime({
        targets: '.header',
        opacity: [0, 1],
        translateY: [-30, 0],
        duration: 800,
        easing: 'easeOutQuad'
    });
    
    // Metrics cards stagger animation
    anime({
        targets: '.metric-card',
        opacity: [0, 1],
        scale: [0.8, 1],
        delay: anime.stagger(100, { start: 300 }),
        duration: 600,
        easing: 'easeOutBack'
    });
    
    // Filter panel animation
    anime({
        targets: '.filter-panel',
        opacity: [0, 1],
        translateY: [20, 0],
        delay: 900,
        duration: 700,
        easing: 'easeOutQuad'
    });
    
    // Charts stagger animation
    anime({
        targets: '.chart-container',
        opacity: [0, 1],
        translateY: [20, 0],
        delay: anime.stagger(150, { start: 1200 }),
        duration: 700,
        easing: 'easeOutQuad'
    });
}

// Floating animation for metric cards
function startFloatingAnimation() {
    anime({
        targets: '.floating-card',
        translateY: [-3, 3],
        direction: 'alternate',
        loop: true,
        duration: 3000,
        easing: 'easeInOutSine',
        delay: anime.stagger(200)
    });
}

// Pulse animation for important elements
function pulseAnimation(selector) {
    anime({
        targets: selector,
        scale: [1, 1.05, 1],
        duration: 800,
        easing: 'easeInOutQuad'
    });
}

// Shake animation for errors
function shakeAnimation(selector) {
    anime({
        targets: selector,
        translateX: [
            { value: -10, duration: 100 },
            { value: 10, duration: 100 },
            { value: -10, duration: 100 },
            { value: 10, duration: 100 },
            { value: 0, duration: 100 }
        ],
        easing: 'easeInOutQuad'
    });
}

// Loading spinner animation
function showLoadingSpinner(containerId) {
    const container = document.querySelector(containerId);
    const spinner = document.createElement('div');
    spinner.className = 'chart-loading';
    spinner.textContent = 'Loading data';
    container.appendChild(spinner);
}

function hideLoadingSpinner(containerId) {
    const container = document.querySelector(containerId);
    const spinner = container.querySelector('.chart-loading');
    if (spinner) {
        anime({
            targets: spinner,
            opacity: [1, 0],
            duration: 300,
            easing: 'easeOutQuad',
            complete: () => spinner.remove()
        });
    }
}

// Fade transition
function fadeTransition(selector, callback) {
    anime({
        targets: selector,
        opacity: [1, 0],
        duration: 300,
        easing: 'easeInQuad',
        complete: () => {
            if (callback) callback();
            anime({
                targets: selector,
                opacity: [0, 1],
                duration: 300,
                easing: 'easeOutQuad'
            });
        }
    });
}

// Scale in animation
function scaleIn(selector, delay = 0) {
    anime({
        targets: selector,
        scale: [0, 1],
        opacity: [0, 1],
        delay: delay,
        duration: 500,
        easing: 'easeOutBack'
    });
}

// Slide in from side
function slideInFromLeft(selector, delay = 0) {
    anime({
        targets: selector,
        translateX: [-100, 0],
        opacity: [0, 1],
        delay: delay,
        duration: 600,
        easing: 'easeOutQuad'
    });
}

function slideInFromRight(selector, delay = 0) {
    anime({
        targets: selector,
        translateX: [100, 0],
        opacity: [0, 1],
        delay: delay,
        duration: 600,
        easing: 'easeOutQuad'
    });
}

// Number counter animation
function animateNumber(element, start, end, duration = 2000, prefix = '', suffix = '') {
    anime({
        targets: { value: start },
        value: end,
        round: 1,
        duration: duration,
        easing: 'easeOutExpo',
        update: function(anim) {
            const currentValue = anim.animations[0].currentValue;
            element.textContent = prefix + Math.round(currentValue).toLocaleString() + suffix;
        }
    });
}

// Stagger animation for list items
function staggerAnimation(selector, delay = 0) {
    anime({
        targets: selector,
        opacity: [0, 1],
        translateY: [20, 0],
        delay: anime.stagger(100, { start: delay }),
        duration: 500,
        easing: 'easeOutQuad'
    });
}

// Export animations
window.animations = {
    initializePageAnimations,
    startFloatingAnimation,
    pulseAnimation,
    shakeAnimation,
    showLoadingSpinner,
    hideLoadingSpinner,
    fadeTransition,
    scaleIn,
    slideInFromLeft,
    slideInFromRight,
    animateNumber,
    staggerAnimation
};
