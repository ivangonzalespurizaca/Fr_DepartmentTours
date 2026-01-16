const correoField = document.getElementById('correo');
const celField = document.getElementById('cel');
const nombreCompletoField = document.getElementById('nombreCompleto');
const personasField = document.getElementById('personas');

function validarCorreo(correo) {
    const correoRegex = /^[\w-\.]+@(gmail\.com|hotmail\.com)$/;
    return correoRegex.test(correo);
}

function validarCel(cel) {
    const celRegex = /^\+\d{1,3}\s?\d{9}$/;
    return celRegex.test(cel);
}

function validarNombreCompleto(nombreCompleto) {
    const nombreCompletoRegex = /^[a-zA-Z\s]+$/;
    return nombreCompletoRegex.test(nombreCompleto);
}

document.getElementById('formulario').addEventListener('submit', function(event) {
    const correo = correoField.value.trim();
    const cel = celField.value.trim();
    const nombreCompleto = nombreCompletoField.value.trim(); 
    const personas = parseInt(personasField.value);
    
    

    let isValid = true;

    if (!validarCorreo(correo)) {
        showError(correoField, 'El correo debe ser un gmail.com o hotmail.com válido.');
        isValid = false;
    } else {
        clearError(correoField, 'ejemplo@xxx.com*');
    }

    if (!validarCel(cel)) {
        showError(celField, 'Colocar prefijo internacional (+XX) seguido de 9 dígitos.');
        isValid = false;
    } else {
        clearError(celField, 'Teléfono(+)*');
    }

    if (!validarNombreCompleto(nombreCompleto)) {
        showError(nombreCompletoField, 'Colocar porfavor nombre completo y solo contener letras');
        isValid = false;
    } else {
        clearError(nombreCompletoField, 'Nombre Completo*');
    }
    
    if (isNaN(personas) || personas <= 0) {
        showError(personasField, 'Ingresa número mayor a 0');
        isValid = false;
    } else {
        clearError(personasField, 'N° Personas*');
    }


/*VALIDACION DE NUMEROS DE PERSONAS*/
personasField.addEventListener('input', function() {
    if (this.value < 1) {
        this.value = ''; 
    }
});
/*ESTA PARTE MANDA LA ALERTA CON SWEETALERT*/
    if (isValid) {
        event.preventDefault(); 
        Swal.fire({
            title: '¡Gracias por tu Reserva solicitada!',
            text: 'Gracias por confiar en nosotros. Pronto recibiras un correo electronico con los detalles. Si tienes algunas consultas, contactanos',
            icon: 'success',
            confirmButtonText: 'Entendido'
        });
        document.getElementById('formulario').reset(); 
    } else {
        event.preventDefault(); 
        Swal.fire({
            title: '¡Ups, Error!',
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
