// Esperar a que el DOM esté completamente cargado
document.addEventListener('DOMContentLoaded', function() {
    
    // Obtener el formulario y los campos
    const form = document.getElementById('registroForm');
    const correoInput = document.getElementById('correo');
    const contrasenaInput = document.getElementById('contrasena');
    
    // Función para validar formato de correo electrónico
    function validarCorreo(correo) {
        const patronCorreo = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return patronCorreo.test(correo);
    }
    
    // Función para validar contraseña (mínimo 8 caracteres)
    function validarContrasena(contrasena) {
        return contrasena.length >= 8;
    }
    
    // Event listener para el envío del formulario
    form.addEventListener('submit', function(event) {
        // Prevenir el envío por defecto del formulario
        event.preventDefault();
        
        // Obtener valores de los campos
        const correo = correoInput.value.trim();
        const contrasena = contrasenaInput.value;
        
        // Variable para controlar si el formulario es válido
        let formularioValido = true;
        
        // Validar correo electrónico
        if (correo === '') {
            alert('Error: El campo de correo no puede estar vacío.');
            formularioValido = false;
            correoInput.focus();
            return;
        }
        
        if (!validarCorreo(correo)) {
            alert('Error: El formato del correo electrónico no es válido.');
            formularioValido = false;
            correoInput.focus();
            return;
        }
        
        // Validar contraseña
        if (!validarContrasena(contrasena)) {
            alert('Error: La contraseña debe tener al menos 8 caracteres.');
            formularioValido = false;
            contrasenaInput.focus();
            return;
        }
        
        // Si todas las validaciones pasan
        if (formularioValido) {
            alert('¡Registro exitoso! Todos los campos son válidos.');
            // Aquí podrías agregar código para enviar los datos al servidor
            // form.submit(); // Descomentar para enviar realmente el formulario
        }
    });
    
    // Validación en tiempo real para el correo
    correoInput.addEventListener('blur', function() {
        const correo = this.value.trim();
        if (correo !== '' && !validarCorreo(correo)) {
            alert('Formato de correo inválido.');
        }
    });
    
    // Validación en tiempo real para la contraseña
    contrasenaInput.addEventListener('input', function() {
        const contrasena = this.value;
        if (contrasena.length > 0 && contrasena.length < 8) {
            this.style.borderColor = '#ff6b6b';
        } else if (contrasena.length >= 8) {
            this.style.borderColor = '#51cf66';
        } else {
            this.style.borderColor = '#ddd';
        }
    });
    
});