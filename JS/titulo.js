const tituloPrincipal = document.getElementById('tituloPrincipal');
const reserva = document.querySelector('.tituloContenedor')

//Aparición del título
function titulo() {
    tituloPrincipal.style.opacity = '1'; // Hacer visible
    tituloPrincipal.style.transform = 'translateY(0)'; // Mover al lugar final
    tituloPrincipal.style.transition='all 1s'
    setTimeout(aumenta, 900);
}
setTimeout(titulo, 500);

//Cambiar color 'Reserva desde S/50'
function amarillo(){
    reserva.style.color='#ffff6f';
    setTimeout(blanco, 1500);
}

function blanco(){
    reserva.style.color='white';
    setTimeout(amarillo, 1500);
}
blanco();

