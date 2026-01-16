let redes = document.getElementsByClassName('imgRRSS');
let logoPie = document.querySelector('.logoPie');
let logo = document.getElementsByClassName('imgLogo');

//Efectos en las redes sociales
function girar360(x){
    x.style.transform='rotate(360deg)';
    x.style.transition='all 1s';
    x.style.cursor='pointer';
}

function volver0(x){
    x.style.transform='rotate(0deg)';
    x.style.transition='all 1s';
}
function social(index){
    switch(index)
    {
        case 0: window.open("http://www.instragram.com","_blank");break;
        case 1: window.open("http://www.facebook.com","_blank");break;
        case 2: window.open("http://tiktok.com","_blank");break;
        case 3: window.open("http://twitter.com","_blank");break;
    }
}
for(let n = 0; n < redes.length; n++){
    redes[n].setAttribute('onmouseover','girar360(this)');
    redes[n].setAttribute('onmouseout','volver0(this)');
    redes[n].setAttribute('onclick','social('+n+')');
}

//Efectos para el logo del pie de pagina
function opacidad(x){
    x.style.cursor='pointer';
    x.style.opacity='0.7';
    x.style.transition='all 0.5s'
    x.style.transform='scale(1.05)'
}

function opacidad1(x){
    x.style.opacity='1';
    x.style.transition='all 0.4s'
    x.style.transform='scale(1)'
}

function Index(x){
    window.location.href = 'index.html';
}

logoPie.setAttribute('onmouseover', 'opacidad(this)');
logoPie.setAttribute('onmouseout', 'opacidad1(this)');
logoPie.setAttribute('onclick', 'Index(this)');

for(let n = 0; n < logo.length; n++){
    logo[n].setAttribute('onmouseover', 'opacidad(this)');
    logo[n].setAttribute('onmouseout', 'opacidad1(this)');
    logo[n].setAttribute('onclick', 'Index(this)');
}
