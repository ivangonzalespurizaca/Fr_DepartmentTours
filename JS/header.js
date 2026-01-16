var itemMenu = document.getElementsByClassName('itemsMenu');
var listaMenu = document.getElementsByClassName('listaMenu');
var cinvicible = document.getElementById('activarMenu');
let navegador = document.getElementById('navegador');

//Items desplegables
function desplegarItems(c){
        itemMenu[c].style.display = 'block';
        itemMenu[c].style.transition = 'all 1s';
}

function ocultarItems(c) {
        itemMenu[c].style.display = 'none';
}

for (let i = 0; i < listaMenu.length; i++) {
    listaMenu[i].setAttribute('onmouseover', 'desplegarItems('+i+')');
    listaMenu[i].setAttribute('onmouseout', 'ocultarItems('+i+')');
}

//Mostrar y ocultar menu pasar el mouse al scrollear
let ultimoScrollY; 

function mostrar() {
    navegador.style.transform = 'translateY(0)'; 
    navegador.style.transition = 'all 0.3s';
}

function ocultar() {
    navegador.style.transform = 'translateY(-130px)'; // Ocultar navegador hacia arriba
    navegador.style.transition = 'all 0.3s';
}

// Detectar el scroll
window.addEventListener('scroll', () => {
    if (window.scrollY > ultimoScrollY) {
        ocultar();
    } else {
        mostrar();
    }

    if (scrollY<130){
        mostrar()
    }
    // Actualizar la posición del scroll
    ultimoScrollY = window.scrollY;
});

cinvicible.setAttribute('onmouseover', 'mostrar()')

