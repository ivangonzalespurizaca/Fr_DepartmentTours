let iconoRS = document.getElementsByClassName('iconoRS');
let mapa = document.querySelector('.mapa');
let contenedorMapa = document.querySelector('.contenedorMapa')

function aumentarElemento(e){
    e.style.cursor='pointer';
    e.style.transform='scale(1.20)';
    e.style.transition='all 0.5s';
    
}

function disminuirElemento(i){
    i.style.transform='scale(1)';
    i.style.transition='all 0.5s';
}

for (let i = 0; i < iconoRS.length; i++){
    iconoRS[i].setAttribute('onmouseover', 'aumentarElemento(this)');
    iconoRS[i].setAttribute('onmouseout', 'disminuirElemento(this)');
}

function aumentarMapa(e){
    e.style.cursor='pointer';
    e.style.transform='scale(1.06)';
    e.style.transition='all 0.5s';
    
}

function disminuirMapa(i){
    i.style.transform='scale(1)';
    i.style.transition='all 0.5s';
}

contenedorMapa.setAttribute('onmouseover', 'aumentarMapa(mapa)')
contenedorMapa.setAttribute('onmouseout', 'disminuirMapa(mapa)')