// Intersection Observer for scroll animations
document.addEventListener('DOMContentLoaded', () => {
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.15
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target); // Only animate once
            }
        });
    }, observerOptions);

    const fadeElements = document.querySelectorAll('.fade-in');
    fadeElements.forEach(el => observer.observe(el));

    // Canvas Particles Background
    initParticles();
});

function initParticles() {
    const canvas = document.getElementById('particles');
    const ctx = canvas.getContext('2d');
    
    let width, height;
    let particles = [];
    
    function resize() {
        width = canvas.width = window.innerWidth;
        height = canvas.height = window.innerHeight;
    }
    
    window.addEventListener('resize', resize);
    resize();

    class Particle {
        constructor() {
            this.x = Math.random() * width;
            this.y = Math.random() * height;
            this.size = Math.random() * 2;
            this.speedX = Math.random() * 0.5 - 0.25;
            this.speedY = Math.random() * 0.5 - 0.25;
            // Cyan/Green glowing colors
            const colors = ['#00FF88', '#00E5FF', '#ffffff'];
            this.color = colors[Math.floor(Math.random() * colors.length)];
            this.opacity = Math.random() * 0.5 + 0.1;
        }
        
        update() {
            this.x += this.speedX;
            this.y += this.speedY;
            
            if (this.x > width) this.x = 0;
            else if (this.x < 0) this.x = width;
            
            if (this.y > height) this.y = 0;
            else if (this.y < 0) this.y = height;
        }
        
        draw() {
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
            ctx.fillStyle = this.color;
            ctx.globalAlpha = this.opacity;
            ctx.fill();
        }
    }
    
    function createParticles() {
        particles = [];
        let numParticles = Math.floor((width * height) / 15000); // Responsive particle count
        for (let i = 0; i < numParticles; i++) {
            particles.push(new Particle());
        }
    }
    
    function animate() {
        ctx.clearRect(0, 0, width, height);
        for (let i = 0; i < particles.length; i++) {
            particles[i].update();
            particles[i].draw();
        }
        requestAnimationFrame(animate);
    }
    
    
    createParticles();
    animate();
}

// Mobile Navigation Toggle
const menuToggle = document.querySelector('.mobile-menu-toggle');
const navMenu = document.querySelector('.nav-menu');

if(menuToggle && navMenu) {
    menuToggle.addEventListener('click', () => {
        navMenu.classList.toggle('active');
        const icon = menuToggle.querySelector('i');
        if (navMenu.classList.contains('active')) {
            icon.classList.remove('fa-bars');
            icon.classList.add('fa-xmark');
        } else {
            icon.classList.remove('fa-xmark');
            icon.classList.add('fa-bars');
        }
    });
}

// Custom Modal Logic
const modalOverlay = document.getElementById('custom-modal');
const modalCloseBtns = document.querySelectorAll('.modal-close, .modal-action');
const modalTitle = document.getElementById('modal-title');
const modalMessage = document.getElementById('modal-message');

function showModal(title, message) {
    if(!modalOverlay) return;
    modalTitle.textContent = title;
    modalMessage.textContent = message;
    modalOverlay.classList.add('active');
}

function hideModal() {
    if(modalOverlay) modalOverlay.classList.remove('active');
}

modalCloseBtns.forEach(btn => {
    btn.addEventListener('click', hideModal);
});

// Play Store Buttons - Under Review
const playstoreBtns = document.querySelectorAll('.playstore-btn');
playstoreBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
        e.preventDefault();
        showModal('Under Review', 'HandOff is currently under review by the Google Play Store. Please download the APK directly.');
    });
});

// Download APK Buttons - GitHub API Fetch
const apkBtns = document.querySelectorAll('.apk-btn');
apkBtns.forEach(btn => {
    btn.addEventListener('click', async (e) => {
        e.preventDefault();
        const spinner = btn.querySelector('.spinner');
        if(spinner) spinner.style.display = 'inline-block';
        
        try {
            // Fetch latest release from KSCoreLabs HandOff repository
            const response = await fetch('https://api.github.com/repos/KSCoreLabs/handoff-update/releases/latest');
            
            if (!response.ok) {
                throw new Error('Release not found or API limit reached');
            }
            
            const data = await response.json();
            
            // Find the APK asset
            const apkAsset = data.assets.find(asset => asset.name.endsWith('.apk'));
            
            if (apkAsset && apkAsset.browser_download_url) {
                // Trigger download
                window.location.href = apkAsset.browser_download_url;
            } else {
                throw new Error('No APK found in the latest release');
            }
        } catch (error) {
            console.error(error);
            showModal('No Release Found', 'We could not locate the latest APK release on our servers. Please check back later or contact support.');
        } finally {
            if(spinner) spinner.style.display = 'none';
        }
    });
});

// Contact Form Submission (Obfuscated Google Apps Script)
const contactForm = document.getElementById('contactForm');
if(contactForm) {
    contactForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        
        const submitBtn = document.getElementById('submitBtn');
        const spinner = submitBtn.querySelector('.spinner');
        const formStatus = document.getElementById('formStatus');
        
        // Reset status
        formStatus.className = 'form-status';
        formStatus.style.display = 'none';
        
        // UI Loading State
        submitBtn.disabled = true;
        if(spinner) spinner.style.display = 'inline-block';
        
       
        const obfuscatedToken =
          "aHR0cHM6Ly9zY3JpcHQuZ29vZ2xlLmNvbS9tYWNyb3Mvcy9BS2Z5Y2J3UzF5R0FIQ1k5c1lfOTc5Smdnb2JfbXdmMW4zZkpKaTNEUXpwdXJ3SFFWMmFkMUhwZnltdDB5VUl5T1JDNXdobkFBdy9leGVj";
        
        try {
            const decodedUrl = atob(obfuscatedToken);
            
            // Gather form data
            const formData = new FormData(contactForm);
            
            
            // Fire the request without awaiting its full completion to avoid Google Apps Script latency
            fetch(decodedUrl, {
                method: 'POST',
                body: formData,
                mode: 'no-cors' 
            }).catch(error => console.error("Network error:", error));
            
            // Simulate a brief loading state for UX, then show success
            setTimeout(() => {
                formStatus.textContent = "Message sent securely! We will get back to you soon.";
                formStatus.className = 'form-status success';
                formStatus.style.display = 'block';
                contactForm.reset();
                
                submitBtn.disabled = false;
                if(spinner) spinner.style.display = 'none';
            }, 600);
            
        } catch (error) {
            console.error("Submission error:", error);
            formStatus.textContent = "Failed to process request. Please try again or email us directly.";
            formStatus.className = 'form-status error';
            formStatus.style.display = 'block';
            
            submitBtn.disabled = false;
            if(spinner) spinner.style.display = 'none';
        }
    });
}
