document.addEventListener('DOMContentLoaded', () => {
    // Theme Toggle Logic
    const themeToggle = document.getElementById('theme-toggle');
    const themeIcon = document.getElementById('theme-icon');
    const currentTheme = localStorage.getItem('theme') || 'dark';

    const setTheme = (theme) => {
        document.documentElement.setAttribute('data-theme', theme);
        localStorage.setItem('theme', theme);

        // Update icon and colors
        if (theme === 'light') {
            themeIcon.setAttribute('data-lucide', 'sun');
            themeToggle.style.color = 'var(--text-white)';
        } else {
            themeIcon.setAttribute('data-lucide', 'moon');
            themeToggle.style.color = 'white';
        }
        lucide.createIcons();
    };

    setTheme(currentTheme);

    themeToggle.addEventListener('click', () => {
        const newTheme = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
        setTheme(newTheme);
    });

    // Mobile Menu Toggle
    const menuToggle = document.getElementById('menu-toggle');
    const navLinks = document.querySelector('.nav-links');
    const menuIcon = document.getElementById('menu-icon');

    if (menuToggle && navLinks) {
        menuToggle.addEventListener('click', () => {
            navLinks.classList.toggle('active');
            const isActive = navLinks.classList.contains('active');
            menuIcon.setAttribute('data-lucide', isActive ? 'x' : 'menu');
            lucide.createIcons();
        });

        // Close menu on link click
        navLinks.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                navLinks.classList.remove('active');
                menuIcon.setAttribute('data-lucide', 'menu');
                lucide.createIcons();
            });
        });
    }

    // Mouse Spotlight Movement
    const spotlight = document.querySelector('.mouse-spotlight');

    document.addEventListener('mousemove', (e) => {
        const { clientX, clientY } = e;

        // Global spotlight
        spotlight.style.setProperty('--x', `${clientX}px`);
        spotlight.style.setProperty('--y', `${clientY}px`);

        // Luxury cards internal glow
        document.querySelectorAll('.luxury-card').forEach(card => {
            const rect = card.getBoundingClientRect();
            const x = clientX - rect.left;
            const y = clientY - rect.top;
            card.style.setProperty('--mouse-x', `${x}px`);
            card.style.setProperty('--mouse-y', `${y}px`);
        });
    });

    // Scroll Progress Bar
    const progressBar = document.createElement('div');
    progressBar.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        height: 3px;
        background: linear-gradient(to right, var(--accent-primary), var(--accent-secondary));
        z-index: 1001;
        width: 0%;
        transition: width 0.1s ease;
    `;
    document.body.appendChild(progressBar);

    window.addEventListener('scroll', () => {
        const winScroll = document.body.scrollTop || document.documentElement.scrollTop;
        const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
        const scrolled = (winScroll / height) * 100;
        progressBar.style.width = scrolled + "%";
    });

    // Magnetic Icons Effect
    const magneticElements = document.querySelectorAll('.nav-links a, nav .logo, nav div a');
    magneticElements.forEach(el => {
        el.addEventListener('mousemove', (e) => {
            const rect = el.getBoundingClientRect();
            const x = e.clientX - rect.left - rect.width / 2;
            const y = e.clientY - rect.top - rect.height / 2;
            el.style.transform = `translate(${x * 0.3}px, ${y * 0.3}px)`;
        });
        el.addEventListener('mouseleave', () => {
            el.style.transform = `translate(0px, 0px)`;
        });
    });

    // Reveal on Scroll
    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

    document.querySelectorAll('[data-reveal]').forEach(el => revealObserver.observe(el));

    // Smooth Scroll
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

    // Certificate Viewer
    const viewer = document.getElementById('viewer');
    const pdfFrame = document.getElementById('pdf-frame');
    const closeBtn = document.getElementById('close-viewer');

    document.querySelectorAll('.cert-trigger').forEach(trigger => {
        trigger.addEventListener('click', () => {
            const file = trigger.getAttribute('data-cert');
            pdfFrame.src = file;
            viewer.style.display = 'flex';
            document.body.style.overflow = 'hidden';
        });
    });

    const closeViewer = () => {
        viewer.style.display = 'none';
        pdfFrame.src = '';
        document.body.style.overflow = 'auto';
    };

    closeBtn?.addEventListener('click', closeViewer);
    viewer?.addEventListener('click', (e) => {
        if (e.target === viewer) closeViewer();
    });

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') closeViewer();
    });

    // Form Interactions
    const form = document.querySelector('form');
    if (form) {
        form.addEventListener('submit', async (e) => {
            e.preventDefault();
            const btn = form.querySelector('button');
            const originalText = btn.innerHTML;

            btn.innerHTML = 'Sending...';
            btn.disabled = true;

            const formData = new FormData(form);
            const response = await fetch(form.action, {
                method: 'POST',
                body: formData,
                headers: { 'Accept': 'application/json' }
            });

            if (response.ok) {
                btn.innerHTML = 'Message Sent';
                form.reset();
            } else {
                btn.innerHTML = 'Error! Try Again';
            }

            setTimeout(() => {
                btn.innerHTML = originalText;
                btn.disabled = false;
            }, 3000);
        });
    }
});
