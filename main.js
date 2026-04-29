/* =========================================
   Hotel Ramachandra - Main JS
   ========================================= */

document.addEventListener('DOMContentLoaded', () => {

    /* ---------- LOADER ---------- */
    const loader = document.querySelector('.loader');
    if (loader) {
        window.addEventListener('load', () => {
            setTimeout(() => loader.classList.add('hidden'), 600);
        });
        setTimeout(() => loader.classList.add('hidden'), 2500);
    }

    /* ---------- HEADER SCROLL EFFECT ---------- */
    const header = document.querySelector('.header');
    const handleScroll = () => {
        if (window.scrollY > 80) {
            header?.classList.add('scrolled');
        } else {
            header?.classList.remove('scrolled');
        }
    };
    window.addEventListener('scroll', handleScroll);
    handleScroll();

    /* ---------- MOBILE MENU ---------- */
    const menuToggle = document.querySelector('.menu-toggle');
    const nav = document.querySelector('.nav');

    if (menuToggle && nav) {
        menuToggle.addEventListener('click', () => {
            menuToggle.classList.toggle('active');
            nav.classList.toggle('active');
            document.body.style.overflow = nav.classList.contains('active') ? 'hidden' : '';
        });

        nav.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                menuToggle.classList.remove('active');
                nav.classList.remove('active');
                document.body.style.overflow = '';
            });
        });
    }

    /* ---------- MENU TABS ---------- */
    const menuTabs = document.querySelectorAll('.menu-tab');
    const menuContents = document.querySelectorAll('.menu-content');

    menuTabs.forEach(tab => {
        tab.addEventListener('click', () => {
            const target = tab.dataset.target;

            menuTabs.forEach(t => t.classList.remove('active'));
            tab.classList.add('active');

            menuContents.forEach(content => {
                if (content.dataset.category === target) {
                    content.style.display = 'grid';
                    content.style.opacity = '0';
                    setTimeout(() => { content.style.opacity = '1'; }, 50);
                } else {
                    content.style.display = 'none';
                }
            });
        });
    });

    /* ---------- SCROLL ANIMATIONS ---------- */
    const observeOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('aos-animate');
                observer.unobserve(entry.target);
            }
        });
    }, observeOptions);

    document.querySelectorAll('[data-aos]').forEach(el => {
        observer.observe(el);
    });

    /* ---------- TESTIMONIAL SLIDER ---------- */
    const testimonials = document.querySelectorAll('.testimonial');
    let currentTestimonial = 0;

    const showTestimonial = (index) => {
        testimonials.forEach((t, i) => {
            t.style.display = i === index ? 'block' : 'none';
            if (i === index) {
                t.style.opacity = '0';
                setTimeout(() => { t.style.opacity = '1'; }, 50);
            }
        });
        document.querySelectorAll('.testimonial-dot').forEach((dot, i) => {
            dot.classList.toggle('active', i === index);
        });
    };

    if (testimonials.length > 0) {
        showTestimonial(0);
        setInterval(() => {
            currentTestimonial = (currentTestimonial + 1) % testimonials.length;
            showTestimonial(currentTestimonial);
        }, 6000);

        document.querySelectorAll('.testimonial-dot').forEach((dot, i) => {
            dot.addEventListener('click', () => {
                currentTestimonial = i;
                showTestimonial(i);
            });
        });
    }

    /* ---------- COUNTERS ---------- */
    const counters = document.querySelectorAll('.counter');
    const startCounter = (counter) => {
        const target = parseInt(counter.dataset.target);
        const duration = 2000;
        const start = performance.now();

        const update = (now) => {
            const elapsed = now - start;
            const progress = Math.min(elapsed / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            counter.textContent = Math.floor(target * eased).toLocaleString();
            if (progress < 1) requestAnimationFrame(update);
        };

        requestAnimationFrame(update);
    };

    const counterObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                startCounter(entry.target);
                counterObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });

    counters.forEach(c => counterObserver.observe(c));

    /* ---------- SMOOTH SCROLL FOR ANCHORS ---------- */
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const href = this.getAttribute('href');
            if (href === '#') return;
            const target = document.querySelector(href);
            if (target) {
                e.preventDefault();
                window.scrollTo({
                    top: target.offsetTop - 80,
                    behavior: 'smooth'
                });
            }
        });
    });

    /* ---------- FORM HANDLING ---------- */
    document.querySelectorAll('form').forEach(form => {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            const btn = form.querySelector('[type="submit"], .btn-submit');
            if (btn) {
                const original = btn.textContent;
                btn.textContent = 'Sending...';
                btn.disabled = true;

                setTimeout(() => {
                    btn.textContent = '✓ Reservation Sent!';
                    btn.style.background = '#2C5530';
                    btn.style.color = '#F4E8D8';

                    setTimeout(() => {
                        btn.textContent = original;
                        btn.disabled = false;
                        btn.style.background = '';
                        btn.style.color = '';
                        form.reset();
                    }, 3000);
                }, 1500);
            }
        });
    });

    /* ---------- DATE PICKER MIN ---------- */
    document.querySelectorAll('input[type="date"]').forEach(input => {
        const today = new Date().toISOString().split('T')[0];
        input.setAttribute('min', today);
        if (!input.value) input.value = today;
    });

    /* ---------- GALLERY LIGHTBOX (BASIC) ---------- */
    document.querySelectorAll('.gallery-item').forEach(item => {
        item.addEventListener('click', () => {
            const img = item.querySelector('img');
            if (!img) return;

            const lightbox = document.createElement('div');
            lightbox.className = 'lightbox';
            lightbox.style.cssText = `
                position: fixed;
                inset: 0;
                background: rgba(15, 7, 5, 0.96);
                z-index: 9999;
                display: flex;
                align-items: center;
                justify-content: center;
                padding: 2rem;
                cursor: zoom-out;
                opacity: 0;
                transition: opacity 0.4s ease;
            `;

            const lightboxImg = document.createElement('img');
            lightboxImg.src = img.src;
            lightboxImg.style.cssText = `
                max-width: 90%;
                max-height: 90%;
                object-fit: contain;
                border-radius: 4px;
                box-shadow: 0 30px 80px rgba(0,0,0,0.6);
                transform: scale(0.9);
                transition: transform 0.4s ease;
            `;

            const close = document.createElement('div');
            close.innerHTML = '&times;';
            close.style.cssText = `
                position: absolute;
                top: 2rem;
                right: 2rem;
                font-size: 3rem;
                color: #F4E8D8;
                cursor: pointer;
                line-height: 1;
                font-family: serif;
            `;

            lightbox.appendChild(lightboxImg);
            lightbox.appendChild(close);
            document.body.appendChild(lightbox);

            requestAnimationFrame(() => {
                lightbox.style.opacity = '1';
                lightboxImg.style.transform = 'scale(1)';
            });

            const closeLightbox = () => {
                lightbox.style.opacity = '0';
                setTimeout(() => lightbox.remove(), 400);
            };

            lightbox.addEventListener('click', closeLightbox);
        });
    });

    /* ---------- PARALLAX ELEMENTS ---------- */
    const parallaxElements = document.querySelectorAll('[data-parallax]');
    if (parallaxElements.length > 0) {
        window.addEventListener('scroll', () => {
            const scrolled = window.pageYOffset;
            parallaxElements.forEach(el => {
                const speed = parseFloat(el.dataset.parallax) || 0.3;
                el.style.transform = `translateY(${scrolled * speed}px)`;
            });
        });
    }

    /* ---------- CURRENT YEAR ---------- */
    const yearEl = document.querySelector('.current-year');
    if (yearEl) yearEl.textContent = new Date().getFullYear();

    /* ---------- HIGHLIGHT TODAY IN HOURS ---------- */
    const today = new Date().getDay();
    const dayMap = ['sunday', 'monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday'];
    const todayRow = document.querySelector(`.hours-table tr.${dayMap[today]}`);
    if (todayRow) todayRow.classList.add('today');

    /* ---------- BACK TO TOP BUTTON ---------- */
    const backToTop = document.createElement('button');
    backToTop.className = 'back-to-top';
    backToTop.innerHTML = '<i class="fa-solid fa-arrow-up"></i>';
    backToTop.setAttribute('aria-label', 'Back to top');
    document.body.appendChild(backToTop);

    window.addEventListener('scroll', () => {
        if (window.scrollY > 500) {
            backToTop.classList.add('visible');
        } else {
            backToTop.classList.remove('visible');
        }
    });

    backToTop.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    /* ---------- WHATSAPP FLOAT BUTTON ---------- */
    const whatsappBtn = document.createElement('a');
    whatsappBtn.className = 'whatsapp-float';
    whatsappBtn.href = 'https://wa.me/914232236353?text=Hello%2C%20I%27d%20like%20to%20make%20a%20reservation%20at%20Hotel%20Ramachandra';
    whatsappBtn.target = '_blank';
    whatsappBtn.rel = 'noopener';
    whatsappBtn.innerHTML = '<i class="fa-brands fa-whatsapp"></i>';
    whatsappBtn.setAttribute('aria-label', 'Contact via WhatsApp');
    document.body.appendChild(whatsappBtn);

    /* ---------- LAZY LOAD IMAGES ---------- */
    document.querySelectorAll('img:not([loading])').forEach(img => {
        img.setAttribute('loading', 'lazy');
    });

    /* ---------- KEYBOARD ESC TO CLOSE ---------- */
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            const lightbox = document.querySelector('.lightbox');
            if (lightbox) {
                lightbox.style.opacity = '0';
                setTimeout(() => lightbox.remove(), 400);
            }
            if (nav?.classList.contains('active')) {
                nav.classList.remove('active');
                menuToggle?.classList.remove('active');
                document.body.style.overflow = '';
            }
        }
    });

    /* ---------- CONSOLE WELCOME ---------- */
    console.log('%c Hotel Ramachandra ', 'background: #8B2331; color: #D4A574; font-size: 24px; padding: 12px; font-family: serif; font-weight: bold;');
    console.log('%c ஹோட்டல் ராமசந்திரா · Coonoor ', 'background: #1F0F0A; color: #F4E8D8; font-size: 14px; padding: 8px;');
});

/* ---------- ANIMATE ON SCROLL STYLES ---------- */
const style = document.createElement('style');
style.textContent = `
    [data-aos] { opacity: 0; transition: opacity 0.8s ease, transform 0.8s ease; }
    [data-aos="fade-up"] { transform: translateY(40px); }
    [data-aos="fade-down"] { transform: translateY(-40px); }
    [data-aos="fade-left"] { transform: translateX(40px); }
    [data-aos="fade-right"] { transform: translateX(-40px); }
    [data-aos="zoom-in"] { transform: scale(0.9); }
    [data-aos].aos-animate { opacity: 1; transform: none; }
    [data-aos][data-aos-delay="100"].aos-animate { transition-delay: 0.1s; }
    [data-aos][data-aos-delay="200"].aos-animate { transition-delay: 0.2s; }
    [data-aos][data-aos-delay="300"].aos-animate { transition-delay: 0.3s; }
    [data-aos][data-aos-delay="400"].aos-animate { transition-delay: 0.4s; }
    [data-aos][data-aos-delay="500"].aos-animate { transition-delay: 0.5s; }
    [data-aos][data-aos-delay="600"].aos-animate { transition-delay: 0.6s; }
    .testimonial { transition: opacity 0.6s ease; }
    .menu-content { transition: opacity 0.4s ease; }
`;
document.head.appendChild(style);
