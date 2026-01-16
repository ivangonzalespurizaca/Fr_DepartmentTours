let slideBanner = document.querySelector(".bannerContenedor");
const   button = document.getElementsByClassName('circle');


let c = 0; 
let valorX = 100 / button.length
let limite = -valorX * (button.length - 1)

function esperar() {
    actualizarSlider();
    setTimeout(slider, 5000); 
}

function slider() {
    c -= valorX;
    if (c < limite) c = 0; 
    setTimeout(esperar, 2000);
}

function actualizarSlider() {
    slideBanner.style.transition = "1s";
    slideBanner.style.transform = "translateX(" + c + "%)";
    
    for (let i = 0; i < button.length; i++){
        if (c === -i * valorX) {
            button[i].style.backgroundColor = '#777'; // Botón activo
        } else {
            button[i].style.backgroundColor = '#ccc'; // Botón inactivo
        }
    }
}

// Eventos para los botones
for (let i = 0; i < button.length; i++){
    button[i].addEventListener('click', () => {
        c = -i * valorX;
        actualizarSlider();
    })
}

esperar()



