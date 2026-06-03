document.addEventListener('DOMContentLoaded', () => {

    /* ==========================================================================
       1. NAV BAR RESPONSIVO AL SCROLL
       ========================================================================== */
    const header = document.getElementById('main-header');

    const handleScrollNavbar = () => {
        if (window.scrollY > 40) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    };

    window.addEventListener('scroll', handleScrollNavbar);
    // Ejecutar una vez al cargar para verificar posición inicial
    handleScrollNavbar();

    /* ==========================================================================
       2. CONTROL DEL MENÚ RESPONSIVO MÓVIL
       ========================================================================== */
    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
    const navMenu = document.getElementById('nav-menu-list');
    const navLinks = document.querySelectorAll('.nav-item a');

    const toggleMobileMenu = () => {
        if (mobileMenuBtn && navMenu) {
            mobileMenuBtn.classList.toggle('active');
            navMenu.classList.toggle('active');
            
            // Bloquear o desbloquear scroll del body al abrir menú móvil
            if (navMenu.classList.contains('active')) {
                document.body.style.overflow = 'hidden';
            } else {
                document.body.style.overflow = '';
            }
        }
    };

    if (mobileMenuBtn && navMenu) {
        mobileMenuBtn.addEventListener('click', toggleMobileMenu);

        // Cerrar el menú al hacer clic en cualquier enlace
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                if (navMenu.classList.contains('active')) {
                    toggleMobileMenu();
                }
            });
        });
    }

    /* ==========================================================================
       3. SCROLL SPY (RESALTAR LINK ACTIVO SEGÚN LA SECCIÓN EN PANTALLA)
       ========================================================================== */
    const sections = document.querySelectorAll('section[id], header[id]');
    const navMenuItems = document.querySelectorAll('.nav-item');

    const scrollActive = () => {
        const scrollY = window.scrollY;
        const isAcerosPage = window.location.pathname.includes('aceros-inoxidables-aleaciones.html');
        const isFerrososPage = window.location.pathname.includes('metales-ferrosos.html');
        const isNoFerrososPage = window.location.pathname.includes('metales-no-ferrosos.html');

        if (isAcerosPage || isFerrososPage || isNoFerrososPage) {
            const contactoSection = document.getElementById('contacto');
            let activeId = isAcerosPage ? 'aceros' : (isFerrososPage ? 'ferrosos' : 'no-ferrosos');
            
            if (contactoSection) {
                const sectionTop = contactoSection.offsetTop - 300;
                if (scrollY >= sectionTop) {
                    activeId = 'contacto';
                }
            }

            navMenuItems.forEach(item => {
                item.classList.remove('active');
                const link = item.querySelector('a');
                if (link) {
                    const href = link.getAttribute('href');
                    if (activeId === 'contacto' && href === '#contacto') {
                        item.classList.add('active');
                    } else if (activeId === 'aceros' && href === 'aceros-inoxidables-aleaciones.html') {
                        item.classList.add('active');
                    } else if (activeId === 'ferrosos' && href === 'metales-ferrosos.html') {
                        item.classList.add('active');
                    } else if (activeId === 'no-ferrosos' && href === 'metales-no-ferrosos.html') {
                        item.classList.add('active');
                    }
                }
            });
        } else {
            // Lógica de Scroll Spy para la Home Page (index.html)
            let currentSectionId = 'inicio'; // por defecto al tope es Inicio
            
            sections.forEach(current => {
                const sectionHeight = current.offsetHeight;
                const sectionTop = current.offsetTop - 150;
                const sectionId = current.getAttribute('id');
                
                if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
                    currentSectionId = sectionId;
                }
            });

            navMenuItems.forEach(item => {
                item.classList.remove('active');
                const link = item.querySelector('a');
                if (link) {
                    const href = link.getAttribute('href');
                    if (href === `#${currentSectionId}` || href === `index.html#${currentSectionId}`) {
                        item.classList.add('active');
                    }
                }
            });
        }
    };

    window.addEventListener('scroll', scrollActive);

    /* ==========================================================================
       4. ENVÍO DE FORMULARIO DE CONTACTO SIMULADO CON EFECTO DE CARGA
       ========================================================================== */
    const contactForm = document.getElementById('narmetal-contact-form');
    const submitBtn = document.getElementById('btn-submit-contact');
    const successModal = document.getElementById('contact-success-modal');
    const closeBtn = document.getElementById('modal-close-btn');
    const okBtn = document.getElementById('modal-ok-btn');

    if (contactForm && submitBtn) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();

            // Activar estado de carga en el botón
            const originalBtnContent = submitBtn.innerHTML;
            submitBtn.disabled = true;
            submitBtn.innerHTML = '<i class="fa-solid fa-circle-notch fa-spin"></i> Enviando información...';

            // Simular respuesta del servidor de 1.2 segundos
            setTimeout(() => {
                // Resetear formulario
                contactForm.reset();

                // Restaurar botón
                submitBtn.disabled = false;
                submitBtn.innerHTML = originalBtnContent;

                // Mostrar Modal de éxito
                if (successModal) {
                    successModal.classList.add('active');
                    document.body.style.overflow = 'hidden';
                }
            }, 1200);
        });
    }

    /* ==========================================================================
       5. CONTROL DEL MODAL DE ÉXITO
       ========================================================================== */
    const closeModal = () => {
        if (successModal) {
            successModal.classList.remove('active');
        }
        document.body.style.overflow = '';
    };

    if (closeBtn) closeBtn.addEventListener('click', closeModal);
    if (okBtn) okBtn.addEventListener('click', closeModal);

    // Cerrar al hacer clic fuera del contenido del modal
    if (successModal) {
        successModal.addEventListener('click', (e) => {
            if (e.target === successModal) {
                closeModal();
            }
        });
    }

    /* ==========================================================================
       6. LÓGICA DEL CARRUSEL DE PORTADA (HERO SLIDER)
       ========================================================================== */
    const slides = document.querySelectorAll('.hero-slide');
    const dots = document.querySelectorAll('.slider-dot');
    const prevBtn = document.getElementById('slider-prev-btn');
    const nextBtn = document.getElementById('slider-next-btn');
    let currentSlide = 0;
    let slideInterval;

    const showSlide = (n) => {
        if (slides.length === 0) return;
        
        slides.forEach(slide => slide.classList.remove('active'));
        dots.forEach(dot => dot.classList.remove('active'));

        currentSlide = (n + slides.length) % slides.length;

        slides[currentSlide].classList.add('active');
        if (dots[currentSlide]) {
            dots[currentSlide].classList.add('active');
        }
    };

    const nextSlide = () => {
        showSlide(currentSlide + 1);
    };

    const prevSlide = () => {
        showSlide(currentSlide - 1);
    };

    const startSlideShow = () => {
        stopSlideShow();
        slideInterval = setInterval(nextSlide, 5000);
    };

    const stopSlideShow = () => {
        clearInterval(slideInterval);
    };

    if (slides.length > 0) {
        if (nextBtn) {
            nextBtn.addEventListener('click', () => {
                nextSlide();
                startSlideShow();
            });
        }

        if (prevBtn) {
            prevBtn.addEventListener('click', () => {
                prevSlide();
                startSlideShow();
            });
        }

        dots.forEach((dot, index) => {
            dot.addEventListener('click', () => {
                showSlide(index);
                startSlideShow();
            });
        });

        startSlideShow();
    }
});