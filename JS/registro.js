const correoField = document.getElementById('correo');
const celField = document.getElementById('cel');
const nombreField = document.getElementById('nombre');

function validarCorreo(correo) {
    const correoRegex = /^[\w-\.]+@(gmail\.com|hotmail\.com)$/;
    return correoRegex.test(correo);
}

function validarCel(cel) {
    const celRegex = /^\+\d{1,3}\s?\d{9}$/;
    return celRegex.test(cel);
}

function validarNombre(nombre) {
    const nombreRegex = /^[a-zA-Z\s]+$/;
    return nombreRegex.test(nombre);
}

document.getElementById('formulario').addEventListener('submit', function(event) {
    const correo = correoField.value.trim();
    const cel = celField.value.trim();
    const nombre = nombreField.value.trim();

    let isValid = true;

    if (!validarCorreo(correo)) {
        showError(correoField, 'El correo debe ser un gmail.com o hotmail.com válido.');
        isValid = false;
    } else {
        clearError(correoField, 'ejemplo@xxx.com*');
    }

    if (!validarCel(cel)) {
        showError(celField, 'El número debe incluir el prefijo internacional (+XX) seguido de 9 dígitos.');
        isValid = false;
    } else {
        clearError(celField, 'Teléfono(+)*');
    }

    if (!validarNombre(nombre)) {
        showError(nombreField, 'El nombre solo debe contener letras y espacios.');
        isValid = false;
    } else {
        clearError(nombreField, 'Nombre*');
    }

/*ESTA PARTE MANDA LA ALERTA CON SWEETALERT*/
    if (isValid) {
        event.preventDefault(); 
        Swal.fire({
            title: '¡Formulario Enviado!',
            text: 'Gracias por contactarnos. Pronto te responderemos.',
            icon: 'success',
            confirmButtonText: 'Ok'
        });
        document.getElementById('formulario').reset(); 
    } else {
        event.preventDefault(); 
        Swal.fire({
            title: '¡Error en el Formulario!',
            text: 'Por favor revisa los campos marcados en rojo.',
            icon: 'error',
            confirmButtonText: 'Corregir'
        });
    }
});

/*ESTA PARTE MANEJA LOS ERRORES*/
function showError(field, mensaje) {
    field.value = ''; 
    field.placeholder = mensaje; 
    field.style.borderColor = 'red'; 
    field.classList.add('error-placeholder'); 
}

function clearError(field, placeholderOriginal) {
    field.placeholder = placeholderOriginal;
    field.style.borderColor = ''; 
    field.classList.remove('error-placeholder');
}




