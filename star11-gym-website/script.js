/* ═══════════════════════════════════════════════════════ */
/*  STAR11 HEALTH & FITNESS GYM — Premium Interactions    */
/* ═══════════════════════════════════════════════════════ */

document.addEventListener('DOMContentLoaded', () => {

    /* ── Preloader ── */
    const preloader = document.getElementById('preloader');
    if (preloader) {
        const hidePreloader = () => setTimeout(() => preloader.classList.add('hidden'), 400);
        window.addEventListener('load', hidePreloader);
        if (document.readyState === 'complete') hidePreloader();
        // Failsafe: always hide after 3 seconds even if images fail
        setTimeout(() => preloader.classList.add('hidden'), 3000);
    }


    /* ── Custom Cursor ── */
    const dot  = document.getElementById('cursor-dot');
    const ring = document.getElementById('cursor-ring');
    if (dot && ring) {
        let mouseX = 0, mouseY = 0;
        let ringX = 0, ringY = 0;

        document.addEventListener('mousemove', (e) => {
            mouseX = e.clientX;
            mouseY = e.clientY;
            dot.style.left = mouseX + 'px';
            dot.style.top  = mouseY + 'px';
        });

        const animateRing = () => {
            ringX += (mouseX - ringX) * 0.15;
            ringY += (mouseY - ringY) * 0.15;
            ring.style.left = ringX + 'px';
            ring.style.top  = ringY + 'px';
            requestAnimationFrame(animateRing);
        };
        animateRing();

        const interactiveEls = document.querySelectorAll('a, button, input, textarea, select, .gallery-item, .tilt-card, .pricing-card');
        interactiveEls.forEach(el => {
            el.addEventListener('mouseenter', () => {
                dot.classList.add('expanded');
                ring.classList.add('expanded');
            });
            el.addEventListener('mouseleave', () => {
                dot.classList.remove('expanded');
                ring.classList.remove('expanded');
            });
        });
    }


    /* ── Navbar Scroll ── */
    const navbar = document.getElementById('navbar');
    if (navbar && !navbar.classList.contains('navbar--solid')) {
        const handleNavScroll = () => {
            navbar.classList.toggle('scrolled', window.scrollY > 60);
        };
        window.addEventListener('scroll', handleNavScroll, { passive: true });
        handleNavScroll();
    }


    /* ── Hamburger ── */
    const hamburger = document.getElementById('hamburger');
    const navLinks  = document.getElementById('nav-links');
    if (hamburger && navLinks) {
        hamburger.addEventListener('click', () => {
            hamburger.classList.toggle('open');
            navLinks.classList.toggle('open');
        });
        navLinks.querySelectorAll('.nav-link').forEach(link => {
            link.addEventListener('click', () => {
                hamburger.classList.remove('open');
                navLinks.classList.remove('open');
            });
        });
    }


    /* ── Scroll Reveal ── */
    const revealEls = document.querySelectorAll('.reveal, .reveal-left, .reveal-right, .reveal-scale, .stagger-reveal');
    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                revealObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    revealEls.forEach(el => revealObserver.observe(el));


    /* ── Counter Animation ── */
    const counters = document.querySelectorAll('.stat-number[data-target]');
    const counterObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (!entry.isIntersecting) return;
            const el = entry.target;
            const target = parseInt(el.dataset.target, 10);
            const duration = 1800;
            const startTime = performance.now();
            const easeOutCubic = t => 1 - Math.pow(1 - t, 3);
            const tick = (now) => {
                const elapsed = now - startTime;
                const progress = Math.min(elapsed / duration, 1);
                el.textContent = Math.round(easeOutCubic(progress) * target);
                if (progress < 1) requestAnimationFrame(tick);
            };
            requestAnimationFrame(tick);
            counterObserver.unobserve(el);
        });
    }, { threshold: 0.5 });
    counters.forEach(c => counterObserver.observe(c));


    /* ── 3D Tilt on Hover ── */
    const tiltCards = document.querySelectorAll('.tilt-card');
    tiltCards.forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            const rotateY = ((x - rect.width / 2) / (rect.width / 2)) * 3;
            const rotateX = ((rect.height / 2 - y) / (rect.height / 2)) * 3;
            card.style.setProperty('--rx', `${rotateX}deg`);
            card.style.setProperty('--ry', `${rotateY}deg`);
        });
        card.addEventListener('mouseleave', () => {
            card.style.setProperty('--rx', '0deg');
            card.style.setProperty('--ry', '0deg');
        });
    });


    /* ── Reviews Carousel ── */
    const reviewsTrack = document.getElementById('reviews-track');
    const prevBtn = document.getElementById('reviews-prev');
    const nextBtn = document.getElementById('reviews-next');

    if (reviewsTrack && prevBtn && nextBtn) {
        let reviewIndex = 0;
        const cards = reviewsTrack.querySelectorAll('.review-card');
        const cardWidth = () => {
            const card = cards[0];
            return card ? card.offsetWidth + 24 : 360;
        };
        const maxIndex = () => Math.max(0, cards.length - Math.floor(reviewsTrack.parentElement.offsetWidth / cardWidth()));

        const scrollReviews = () => {
            reviewsTrack.style.transform = `translateX(-${reviewIndex * cardWidth()}px)`;
        };

        nextBtn.addEventListener('click', () => {
            reviewIndex = Math.min(reviewIndex + 1, maxIndex());
            scrollReviews();
        });
        prevBtn.addEventListener('click', () => {
            reviewIndex = Math.max(reviewIndex - 1, 0);
            scrollReviews();
        });

        let startX = 0, isDragging = false;
        reviewsTrack.addEventListener('touchstart', (e) => { startX = e.touches[0].clientX; isDragging = true; }, { passive: true });
        reviewsTrack.addEventListener('touchmove', (e) => {
            if (!isDragging) return;
            const diff = e.touches[0].clientX - startX;
            if (Math.abs(diff) > 50) {
                isDragging = false;
                if (diff < 0) reviewIndex = Math.min(reviewIndex + 1, maxIndex());
                else reviewIndex = Math.max(reviewIndex - 1, 0);
                scrollReviews();
            }
        }, { passive: true });
    }


    /* ── Gallery Lightbox (Simple) ── */
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.getElementById('lightbox-img');
    const lightboxClose = document.getElementById('lightbox-close');
    const galleryItems = document.querySelectorAll('.gallery-item');

    if (lightbox && galleryItems.length > 0) {
        galleryItems.forEach(item => {
            item.addEventListener('click', () => {
                const img = item.querySelector('img');
                if (img && lightboxImg) {
                    lightboxImg.src = img.src;
                    lightboxImg.alt = img.alt;
                    lightbox.classList.add('active');
                    document.body.style.overflow = 'hidden';
                }
            });
        });

        if (lightboxClose) {
            lightboxClose.addEventListener('click', () => {
                lightbox.classList.remove('active');
                document.body.style.overflow = '';
            });
        }
        lightbox.addEventListener('click', (e) => {
            if (e.target === lightbox) {
                lightbox.classList.remove('active');
                document.body.style.overflow = '';
            }
        });

        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && lightbox.classList.contains('active')) {
                lightbox.classList.remove('active');
                document.body.style.overflow = '';
            }
        });
    }


    /* ══════════════════════════════════════════════════════════ */
    /*  BMI CALCULATOR                                           */
    /* ══════════════════════════════════════════════════════════ */
    const bmiCalcBtn = document.getElementById('bmi-calculate');
    if (bmiCalcBtn) {

        // Gender toggle
        const genderBtns = document.querySelectorAll('.bmi-gender-btn');
        genderBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                genderBtns.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
            });
        });

        // Calculate
        bmiCalcBtn.addEventListener('click', () => {
            const weightEl = document.getElementById('bmi-weight');
            const heightEl = document.getElementById('bmi-height');
            if (!weightEl || !heightEl) return;

            const weight = parseFloat(weightEl.value);
            const height = parseFloat(heightEl.value) / 100;

            if (!weight || !height || height <= 0) {
                alert('Please enter valid weight and height.');
                return;
            }

            const bmi = weight / (height * height);
            const bmiRounded = Math.round(bmi * 10) / 10;

            // Show result
            const placeholder = document.getElementById('bmi-placeholder');
            const data = document.getElementById('bmi-data');
            if (placeholder) placeholder.style.display = 'none';
            if (data) data.style.display = 'block';

            // Animated score count-up
            const scoreEl = document.getElementById('bmi-value');
            if (scoreEl) {
                const startTime = performance.now();
                const duration = 1200;
                const easeOut = t => 1 - Math.pow(1 - t, 3);

                const tickScore = (now) => {
                    const progress = Math.min((now - startTime) / duration, 1);
                    scoreEl.textContent = (easeOut(progress) * bmiRounded).toFixed(1);
                    if (progress < 1) requestAnimationFrame(tickScore);
                };
                requestAnimationFrame(tickScore);
            }

            // Ring progress animation
            const ringFill = document.getElementById('bmi-ring-progress');
            if (ringFill) {
                const circumference = 2 * Math.PI * 52; // 326.73
                const clampedBmi = Math.min(Math.max(bmi, 10), 40);
                const fillPercent = ((clampedBmi - 10) / 30);
                const dashoffset = circumference * (1 - fillPercent);
                ringFill.style.transition = 'stroke-dashoffset 1.2s ease-out';
                ringFill.style.strokeDashoffset = dashoffset;
            }

            // Pointer on scale
            const pointer = document.getElementById('bmi-pointer');
            if (pointer) {
                const clampedBmi = Math.min(Math.max(bmi, 15), 40);
                const percent = ((clampedBmi - 15) / 25) * 100;
                pointer.style.left = percent + '%';
            }

            // Category message
            const categoryEl = document.getElementById('bmi-category');
            const messageEl = document.getElementById('bmi-message');

            let category, message, color;
            if (bmi < 18.5) {
                category = 'Underweight';
                message = 'You are below the healthy range. Our trainers can design a muscle-building and nutrition plan.';
                color = '#3b82f6';
            } else if (bmi < 25) {
                category = 'Normal Weight';
                message = "Great job! You're in the healthy range. Keep it up with regular exercise and good nutrition.";
                color = '#22c55e';
            } else if (bmi < 30) {
                category = 'Overweight';
                message = "You're above the healthy range. Our HIIT classes and guided plans can help you get back on track.";
                color = '#f59e0b';
            } else {
                category = 'Obese';
                message = 'Your BMI indicates health risk. Our certified trainers specialize in safe weight-loss programs.';
                color = '#ef4444';
            }

            if (categoryEl) { categoryEl.textContent = category; categoryEl.style.color = color; }
            if (messageEl)  { messageEl.textContent = message; }
            if (ringFill)   { ringFill.style.stroke = color; }
        });
    }


    /* ── Contact Form UX ── */
    const form = document.getElementById('contact-form');
    if (form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            const btn = form.querySelector('button[type="submit"]');
            const originalText = btn.textContent;
            btn.textContent = 'Sent Successfully!';
            btn.style.background = '#22c55e';
            btn.disabled = true;
            setTimeout(() => {
                btn.textContent = originalText;
                btn.style.background = '';
                btn.disabled = false;
                form.reset();
            }, 2500);
        });
    }


    /* ── Smooth scroll for anchor links ── */
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', (e) => {
            const targetId = anchor.getAttribute('href');
            if (targetId === '#') return;
            const target = document.querySelector(targetId);
            if (target) {
                e.preventDefault();
                target.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        });
    });


    /* ── Scroll Progress Bar ── */
    const progressBar = document.getElementById('scroll-progress');
    if (progressBar) {
        window.addEventListener('scroll', () => {
            const winScroll = document.body.scrollTop || document.documentElement.scrollTop;
            const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
            const scrolled = (winScroll / height) * 100;
            progressBar.style.width = scrolled + "%";
        }, { passive: true });
    }

    /* ── Parallax on scroll ── */
    const parallaxSections = document.querySelectorAll('.stats-bar, .cta-banner');
    if (parallaxSections.length > 0) {
        window.addEventListener('scroll', () => {
            parallaxSections.forEach(sec => {
                const rect = sec.getBoundingClientRect();
                const speed = 0.3;
                const offset = rect.top * speed;
                sec.style.backgroundPositionY = offset + 'px';
            });
        }, { passive: true });
    }

});
