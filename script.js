document.addEventListener('DOMContentLoaded', () => {
    const vetForm = document.getElementById('vetForm');
    const emailModal = new bootstrap.Modal(document.getElementById('emailModal'));

    // 1. Validación de Formulario y Apertura de Correo
    vetForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const name = document.getElementById('uName').value;
        const email = document.getElementById('uEmail').value;
        const msg = document.getElementById('uMsg').value;

        // Validación básica extra
        if (name.length < 3) {
            alert('Por favor, ingresa un nombre válido.');
            return;
        }

        // Simulación de envío preparando el mailto
        const mailtoLink = `mailto:contacto@vetcare.do?subject=Cita Veterinaria - ${name}&body=Nombre: ${name}%0D%0AEmail: ${email}%0D%0AMensaje: ${msg}`;
        
        // Disparar apertura del cliente de correo
        window.location.href = mailtoLink;

        // Detectar el enfoque para mostrar la ventana modal de simulacro
        // Se activa con un pequeño delay para coincidir con la acción del navegador
        setTimeout(() => {
            emailModal.show();
            vetForm.reset();
        }, 800);
    });

    // 2. Scroll Suave
    document.querySelectorAll('a.nav-link').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const targetId = this.getAttribute('href');
            if(targetId.startsWith('#')) {
                e.preventDefault();
                const targetElement = document.querySelector(targetId);
                window.scrollTo({
                    top: targetElement.offsetTop - 70,
                    behavior: 'smooth'
                });
            }
        });
    });

    // 3. Animación Navbar al Scroll
    window.addEventListener('scroll', () => {
        const nav = document.querySelector('.navbar');
        if (window.scrollY > 100) {
            nav.style.padding = "5px 0";
            nav.style.backgroundColor = "rgba(44, 62, 80, 0.95)";
        } else {
            nav.style.padding = "15px 0";
            nav.style.backgroundColor = "#2C3E50";
        }
    });
});