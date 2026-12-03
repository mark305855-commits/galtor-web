document.addEventListener('DOMContentLoaded', () => {
    const WHATSAPP_NUMBER = '523318541169';

    // 1. Menú de navegación móvil (Hamburguesa)
    const menuToggle = document.getElementById('menu-toggle');
    const navMenu = document.getElementById('nav-menu');
    const navLinks = document.querySelectorAll('.nav-link, .nav-cta');

    if (menuToggle && navMenu) {
        menuToggle.addEventListener('click', () => {
            const isOpen = navMenu.classList.toggle('active');
            menuToggle.setAttribute('aria-expanded', isOpen);
        });

        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                navMenu.classList.remove('active');
                menuToggle.setAttribute('aria-expanded', 'false');
            });
        });
    }

    // 2. Sombra dinámica en el encabezado al hacer scroll
    const header = document.getElementById('header');
    if (header) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 20) {
                header.classList.add('scrolled');
            } else {
                header.classList.remove('scrolled');
            }
        });
    }

    // 3. Envío del Formulario Rápido (Portada) hacia WhatsApp con filtro anti-spam
    const quickForm = document.getElementById('quick-contact-form');
    if (quickForm) {
        quickForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const honeypot = document.getElementById('quick-honeypot');
            if (honeypot && honeypot.value !== '') return; // Bloquea bots de spam

            const name = document.getElementById('quick-name').value.trim();
            const zone = document.getElementById('quick-zone').value.trim();
            const type = document.getElementById('quick-type').value;

            const message = `Hola GALTOR Inmobiliaria, mi nombre es ${name}. Quiero recibir orientación para vender mi ${type} en la zona de ${zone}.`;
            window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`, '_blank');
        });
    }

    // 4. Autoevaluación interactiva de Exención de ISR
    const isrChecks = document.querySelectorAll('.isr-check');
    const isrResult = document.getElementById('isr-result');
    const btnIsrWhatsapp = document.getElementById('btn-isr-whatsapp');

    function updateIsrEvaluation() {
        const checkedCount = Array.from(isrChecks).filter(chk => chk.checked).length;
        if (checkedCount === 0) {
            isrResult.textContent = 'Selecciona los puntos que cumples para ver tu diagnóstico orientativo.';
        } else if (checkedCount === 4) {
            isrResult.textContent = '¡Excelente! Cumples con los 4 indicadores principales para exentar el ISR. En GALTOR te ayudamos a validarlo ante notario.';
        } else {
            isrResult.textContent = `Has marcado ${checkedCount} de 4 requisitos. Contáctanos para revisar tu documentación y orientarte antes de poner en venta tu casa.`;
        }
    }

    isrChecks.forEach(check => check.addEventListener('change', updateIsrEvaluation));

    if (btnIsrWhatsapp) {
        btnIsrWhatsapp.addEventListener('click', () => {
            const selectedItems = Array.from(isrChecks)
                .filter(chk => chk.checked)
                .map(chk => chk.value);

            let message = 'Hola GALTOR Inmobiliaria, me gustaría recibir orientación sobre la exención de ISR para la venta de mi casa habitación.';
            if (selectedItems.length > 0) {
                message += ` Actualmente cuento con: ${selectedItems.join(', ')}.`;
            }
            window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`, '_blank');
        });
    }

    // 5. Envío del Formulario Principal de Contacto hacia WhatsApp con filtro anti-spam
    const mainForm = document.getElementById('main-contact-form');
    if (mainForm) {
        mainForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const honeypot = document.getElementById('main-honeypot');
            if (honeypot && honeypot.value !== '') return; // Bloquea bots de spam

            const fullName = document.getElementById('full-name').value.trim();
            const phone = document.getElementById('phone').value.trim();
            const location = document.getElementById('location').value.trim();
            const userMessage = document.getElementById('message').value.trim();

            const text = `Hola GALTOR Inmobiliaria, soy ${fullName} (Tel: ${phone}). Mi propiedad está en ${location}. Comentario: ${userMessage}`;
            window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`, '_blank');
        });
    }

    // 6. Banner de Aviso de Cookies
    const cookieBanner = document.getElementById('cookie-banner');
    const acceptCookiesBtn = document.getElementById('accept-cookies');

    if (cookieBanner && acceptCookiesBtn) {
        if (!localStorage.getItem('galtor_cookies_accepted')) {
            cookieBanner.removeAttribute('hidden');
        }
        acceptCookiesBtn.addEventListener('click', () => {
            localStorage.setItem('galtor_cookies_accepted', 'true');
            cookieBanner.setAttribute('hidden', '');
        });
    }

    // 7. Año actual automático en el pie de página
    const yearSpan = document.getElementById('current-year');
    if (yearSpan) {
        yearSpan.textContent = new Date().getFullYear();
    }
});document.addEventListener('DOMContentLoaded', () => {
    const WHATSAPP_NUMBER = '523318541169';

    // 1. Menú de navegación móvil (Hamburguesa)
    const menuToggle = document.getElementById('menu-toggle');
    const navMenu = document.getElementById('nav-menu');
    const navLinks = document.querySelectorAll('.nav-link, .nav-cta');

    if (menuToggle && navMenu) {
        menuToggle.addEventListener('click', () => {
            const isOpen = navMenu.classList.toggle('active');
            menuToggle.setAttribute('aria-expanded', isOpen);
        });

        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                navMenu.classList.remove('active');
                menuToggle.setAttribute('aria-expanded', 'false');
            });
        });
    }

    // 2. Sombra dinámica en el encabezado al hacer scroll
    const header = document.getElementById('header');
    if (header) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 20) {
                header.classList.add('scrolled');
            } else {
                header.classList.remove('scrolled');
            }
        });
    }

    // 3. Envío del Formulario Rápido (Portada) hacia WhatsApp con filtro anti-spam
    const quickForm = document.getElementById('quick-contact-form');
    if (quickForm) {
        quickForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const honeypot = document.getElementById('quick-honeypot');
            if (honeypot && honeypot.value !== '') return; // Bloquea bots de spam

            const name = document.getElementById('quick-name').value.trim();
            const zone = document.getElementById('quick-zone').value.trim();
            const type = document.getElementById('quick-type').value;

            const message = `Hola GALTOR Inmobiliaria, mi nombre es ${name}. Quiero recibir orientación para vender mi ${type} en la zona de ${zone}.`;
            window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`, '_blank');
        });
    }

    // 4. Autoevaluación interactiva de Exención de ISR
    const isrChecks = document.querySelectorAll('.isr-check');
    const isrResult = document.getElementById('isr-result');
    const btnIsrWhatsapp = document.getElementById('btn-isr-whatsapp');

    function updateIsrEvaluation() {
        const checkedCount = Array.from(isrChecks).filter(chk => chk.checked).length;
        if (checkedCount === 0) {
            isrResult.textContent = 'Selecciona los puntos que cumples para ver tu diagnóstico orientativo.';
        } else if (checkedCount === 4) {
            isrResult.textContent = '¡Excelente! Cumples con los 4 indicadores principales para exentar el ISR. En GALTOR te ayudamos a validarlo ante notario.';
        } else {
            isrResult.textContent = `Has marcado ${checkedCount} de 4 requisitos. Contáctanos para revisar tu documentación y orientarte antes de poner en venta tu casa.`;
        }
    }

    isrChecks.forEach(check => check.addEventListener('change', updateIsrEvaluation));

    if (btnIsrWhatsapp) {
        btnIsrWhatsapp.addEventListener('click', () => {
            const selectedItems = Array.from(isrChecks)
                .filter(chk => chk.checked)
                .map(chk => chk.value);

            let message = 'Hola GALTOR Inmobiliaria, me gustaría recibir orientación sobre la exención de ISR para la venta de mi casa habitación.';
            if (selectedItems.length > 0) {
                message += ` Actualmente cuento con: ${selectedItems.join(', ')}.`;
            }
            window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`, '_blank');
        });
    }

    // 5. Envío del Formulario Principal de Contacto hacia WhatsApp con filtro anti-spam
    const mainForm = document.getElementById('main-contact-form');
    if (mainForm) {
        mainForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const honeypot = document.getElementById('main-honeypot');
            if (honeypot && honeypot.value !== '') return; // Bloquea bots de spam

            const fullName = document.getElementById('full-name').value.trim();
            const phone = document.getElementById('phone').value.trim();
            const location = document.getElementById('location').value.trim();
            const userMessage = document.getElementById('message').value.trim();

            const text = `Hola GALTOR Inmobiliaria, soy ${fullName} (Tel: ${phone}). Mi propiedad está en ${location}. Comentario: ${userMessage}`;
            window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`, '_blank');
        });
    }

    // 6. Banner de Aviso de Cookies
    const cookieBanner = document.getElementById('cookie-banner');
    const acceptCookiesBtn = document.getElementById('accept-cookies');

    if (cookieBanner && acceptCookiesBtn) {
        if (!localStorage.getItem('galtor_cookies_accepted')) {
            cookieBanner.removeAttribute('hidden');
        }
        acceptCookiesBtn.addEventListener('click', () => {
            localStorage.setItem('galtor_cookies_accepted', 'true');
            cookieBanner.setAttribute('hidden', '');
        });
    }

    // 7. Año actual automático en el pie de página
    const yearSpan = document.getElementById('current-year');
    if (yearSpan) {
        yearSpan.textContent = new Date().getFullYear();
    }
});