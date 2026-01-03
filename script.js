// --- 1. HERO TEXT LOOP ---
const words = ["FOR THE WEB.", "WITH CODE.", "YOUR MIND.", "THE SYSTEM."];
let i = 0;
function typeLoop() {
    const element = document.getElementById('loop-text');
    if(element) {
        element.innerText = words[i];
        i = (i + 1) % words.length;
    }
}
setInterval(typeLoop, 2000);

// --- 2. SCROLL ANIMATION OBSERVER ---
const observerOptions = { threshold: 0.1 }; // Lowered threshold for mobile
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('active');
        }
    });
}, observerOptions);

document.querySelectorAll('.reveal-on-scroll').forEach((el) => {
    observer.observe(el);
});