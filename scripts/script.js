/* ============================================================
   ARCHIVO: script.js
   AUTOR: Alejandro Martínez
   DESCRIPCIÓN:
   Funciones ligeras para mejorar la experiencia de usuario (UX)
   sin saturar la página ni agregar complejidad innecesaria.
   ============================================================ */


/* ============================================================
   1. COPIAR CORREO AL PORTAPAPELES
   ------------------------------------------------------------
   - Los botones son <button>, así que clic, Enter y Espacio
     funcionan de forma nativa (también con lector de pantalla).
   - Da retroalimentación visual al usuario.
   ============================================================ */

function copiarTexto(elementoTexto, elementoBoton) {
    navigator.clipboard.writeText(elementoTexto.textContent.trim())
        .then(() => {
            const original = elementoBoton.textContent;
            elementoBoton.textContent = 'Copiado';
            setTimeout(() => { elementoBoton.textContent = original; }, 1500);
        })
        .catch(err => console.error('Error al copiar:', err));
}

function activarCopiado(idTexto, idBoton) {
    const texto = document.getElementById(idTexto);
    const boton = document.getElementById(idBoton);
    if (!texto || !boton) return;

    boton.addEventListener('click', () => copiarTexto(texto, boton));
}

activarCopiado('email-gmail', 'copy-gmail');
activarCopiado('email-outlook', 'copy-outlook');


/* ============================================================
   2. ANIMACIONES SUAVES AL HACER SCROLL
   ------------------------------------------------------------
   - Hace que las secciones aparezcan suavemente.
   - Si el navegador no soporta IntersectionObserver, se muestra
     todo de inmediato (sin animación) para no dejar contenido oculto.
   ============================================================ */

const elementosAnimados = document.querySelectorAll('.section, .project-card, .blog-card, .skills-block');

if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target); // ya no hace falta seguir observando
            }
        });
    }, {
        threshold: 0.2
    });

    elementosAnimados.forEach(el => observer.observe(el));
} else {
    elementosAnimados.forEach(el => el.classList.add('visible'));
}


/* ============================================================
   3. EFECTO SUAVE EN EL MENÚ AL HACER SCROLL
   ------------------------------------------------------------
   - Hace que el menú se vea más elegante al desplazarse.
   ============================================================ */

const header = document.querySelector('.header');

if (header) {
    window.addEventListener('scroll', () => {
        header.classList.toggle('header--scrolled', window.scrollY > 20);
    }, { passive: true });
}


/* ============================================================
   4. MENÚ MÓVIL
   ------------------------------------------------------------
   - Abre/cierra el menú con el botón hamburguesa.
   - Se cierra al elegir una sección o al presionar Escape.
   ============================================================ */

const navToggle = document.querySelector('.nav__toggle');
const navMenu = document.getElementById('nav-menu');

if (navToggle && navMenu) {
    const cerrarMenu = () => {
        navMenu.classList.remove('nav__menu--open');
        navToggle.setAttribute('aria-expanded', 'false');
        navToggle.setAttribute('aria-label', 'Abrir menú');
    };

    navToggle.addEventListener('click', () => {
        const abierto = navMenu.classList.toggle('nav__menu--open');
        navToggle.setAttribute('aria-expanded', String(abierto));
        navToggle.setAttribute('aria-label', abierto ? 'Cerrar menú' : 'Abrir menú');
    });

    navMenu.addEventListener('click', (e) => {
        if (e.target.closest('a')) cerrarMenu();
    });

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') cerrarMenu();
    });
}
