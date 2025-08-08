function navigateTo(sectionId) {
    document.querySelectorAll('.section').forEach(section => {
        section.classList.add('hidden');
    });
    document.getElementById(sectionId).classList.remove('hidden');
    window.scrollTo({ top: 0, behavior: 'smooth' });

    // Play or resume music when navigating to Carta or Galería
    const music = document.getElementById('backgroundMusic');
    if (sectionId === 'carta' || sectionId === 'galeria') {
        music.play().catch(error => {
            console.log("Autoplay blocked by browser, user interaction may be needed:", error);
        });
    }
}

// Show the initial section
document.getElementById('inicio').classList.remove('hidden');

// Add click event listeners to navbar links
document.querySelectorAll('nav ul li a').forEach(link => {
    link.addEventListener('click', (event) => {
        event.preventDefault(); // Prevent default anchor behavior
        const sectionId = link.getAttribute('href').substring(1); // Get section ID from href
        navigateTo(sectionId);
    });
});

// Toggle music with Enter key
document.addEventListener('keydown', (event) => {
    const music = document.getElementById('backgroundMusic');
    if (event.key === 'Enter' && music.paused) {
        music.play().catch(error => {
            console.log("Autoplay blocked by browser, user interaction may be needed:", error);
        });
    }
    else if (event.key === 'Enter' && !music.paused) {
        music.pause();
    }
});

// Create floating hearts
function createHeart() {
    const heart = document.createElement('div');
    heart.classList.add('heart');
    heart.innerHTML = '❤️';
    heart.style.left = Math.random() * 100 + 'vw'; // Random horizontal position
    heart.style.animationDuration = Math.random() * 2 + 4 + 's'; // Random duration between 4-6s
    heart.style.setProperty('--sway', Math.random() * 2 - 1); // Random sway for horizontal movement
    document.body.appendChild(heart);

    // Remove heart after animation completes
    setTimeout(() => {
        heart.remove();
    }, 6000); // Matches max animation duration
}

// Generate hearts every 500ms
setInterval(createHeart, 500);


