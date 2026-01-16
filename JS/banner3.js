let slideBanner = document.querySelector('.bannerContenedor');
const button = document.getElementsByClassName('circle');

let c = 0; // Posición actual
let valorX = -25; // Porcentaje para desplazar el slider

function esperar() {
    actualizarSlider();
    setTimeout(slider, 5000); // Llama al slider cada 5 segundos
}

function slider() {
    c += valorX;
    if (c < -75) c = 0; // Reinicia al inicio si se pasa del último slide
    setTimeout(esperar, 2000);
}

function actualizarSlider() {
    slideBanner.style.transition = "2s";
    slideBanner.style.transform = "translateX(" + c + "%)";
    
    // Restablecer colores de fondo de todos los botones
    button[0].style.backgroundColor = '#ccc'; 
    button[1].style.backgroundColor = '#ccc'; 
    button[2].style.backgroundColor = '#ccc'; 
    button[3].style.backgroundColor = '#ccc'; 

    // Cambiar color del botón activo
    if (c === 0) {
        button[0].style.backgroundColor = '#777'; 
    } else if (c === -25) {
        button[1].style.backgroundColor = '#777'; 
    } else if (c === -50) {
        button[2].style.backgroundColor = '#777';
    } else if (c === -75) {
        button[3].style.backgroundColor = '#777';
    }   
}

// Eventos para los botones
button[0].addEventListener('click', () => {
    c = 0; // Primera posición
    actualizarSlider();
})

button[1].addEventListener('click', () => {
    c = -25; // Segunda posición
    actualizarSlider();
})

button[2].addEventListener('click', () => {
    c = -50; // Tercera posición
    actualizarSlider();
})
button[3].addEventListener('click', () => {
    c = -75; // Tercera posición
    actualizarSlider();
})
esperar();




