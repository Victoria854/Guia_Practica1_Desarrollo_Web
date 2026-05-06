document.addEventListener('DOMContentLoaded', () => {
    const registrationForm = document.querySelector('form');

    registrationForm.addEventListener('submit', (e) => {
        e.preventDefault();

        const nombre = document.getElementById('nombre').value.trim();
        const email = document.getElementById('email').value.trim();
        const password = document.getElementById('contrasena').value;

        if (nombre === "") {
            alert("Por favor, ingresa tu nombre.");
            return;
        }
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (email === "") {
            alert("El correo electrónico no puede estar vacío.");
            return;
        } else if (!emailRegex.test(email)) {
            alert("Por favor, ingresa un formato de correo electrónico válido (ejemplo: usuario@correo.com).");
            return;
        }
        if (password.length < 8) {
            alert("La contraseña debe tener al menos 8 caracteres.");
            return;
        }
        alert("¡Registro exitoso! Todos los datos son válidos.");      
    });
});
