const imgContenido = document.getElementsByClassName('imgVerMas');
const imgDestinos = document.getElementsByClassName('imgDestinos');
const contPaso = document.getElementsByClassName('paso1');
const contTxt = document.getElementsByClassName('paso1Titulo');
const txt = document.getElementsByClassName('paso1txt');
const imgSeccIzq = document.getElementsByClassName('imagenIzq');
const imgSeccDer = document.getElementsByClassName('imagenDer');
const imgColaboradores = document.getElementsByClassName('imgColaboradores');


//Efectos en el contenedor de servicio (Ver más)
for (let i = 0; i < imgContenido.length; i++){
    imgContenido[i].addEventListener('mouseover', ()=>{
        imgContenido[i].style.opacity='0.8'; 
        imgContenido[i].style.transform='scale(1.2)';
    })
    imgContenido[i].addEventListener('mouseout', ()=>{
        imgContenido[i].style.opacity='1'; 
        imgContenido[i].style.transform='scale(1)';
    })
}
//Efectos en las imagenes de la sección Destinos más populares
for (let i = 0; i < imgDestinos.length; i++){
    imgDestinos[i].addEventListener('mouseover',()=>{
        imgDestinos[i].style.borderRadius='0 0 0 0';
        imgDestinos[i].style.transform='scale(1.05)';
        imgDestinos[i].style.boxShadow='0 0 8px #000c';
        imgDestinos[i].style.cursor='pointer';
        imgDestinos[i].style.transition='all 0.5s';
    })
    imgDestinos[i].addEventListener('mouseout',()=>{
        imgDestinos[i].style.borderRadius='50px 0';
        imgDestinos[i].style.transform='scale(1)';
        imgDestinos[i].style.boxShadow='';
        imgDestinos[i].style.transition='all 0.5s';
    })
}

//Efectos en las imagenes en la seccion tres simples pasos
function aparecerTexto(i){
    contTxt[i].style.opacity='1';
    contTxt[i].style.visibility='visible';
    txt[i].style.transform='translateY(60px)';
}

function desaparecerTexto(i){
    contTxt[i].style.opacity='0';
    contTxt[i].style.visibility='hidden';
    txt[i].style.transform='translateY(0%)';
}

for (let i = 0; i < contPaso.length; i++){
    contPaso[i].setAttribute('onmouseover', 'aparecerTexto('+i+')');
    contPaso[i].setAttribute('onmouseout', 'desaparecerTexto('+i+')');
}

//Efectos en las imagenes Tips y Recomendaciones / ¿Quiénes somos?
for (let i = 0; i < imgSeccDer.length; i++){
    imgSeccDer[i].addEventListener('mouseover', ()=>{
        imgSeccDer[i].style.transform ='rotate(0)';
        imgSeccDer[i].style.transform ='scale(1.08)';
        imgSeccDer[i].style.cursor ='pointer';
        imgSeccDer[i].style.boxShadow ='10px 8px 10px #0003';
        imgSeccDer[i].style.transition = 'all 0.5s'
    })
    imgSeccDer[i].addEventListener('mouseout', ()=>{
        imgSeccDer[i].style.transform ='scale(1)';
        imgSeccDer[i].style.transform ='rotate(2deg)'
        imgSeccDer[i].style.boxShadow ='3px 5px 5px #0004';
        imgSeccDer[i].style.transition = 'all 0.5s'
    })
}

for (let i = 0; i < imgSeccIzq.length; i++){
    imgSeccIzq[i].addEventListener('mouseover', ()=>{
        imgSeccIzq[i].style.transform ='rotate(0)';
        imgSeccIzq[i].style.transform ='scale(1.08)';
        imgSeccIzq[i].style.cursor ='pointer';
        imgSeccIzq[i].style.boxShadow ='10px 8px 10px #0003';
        imgSeccIzq[i].style.transition = 'all 0.5s'
    })
    imgSeccIzq[i].addEventListener('mouseout', ()=>{
        imgSeccIzq[i].style.transform ='scale(1)';
        imgSeccIzq[i].style.transform ='rotate(-2deg)'
        imgSeccIzq[i].style.boxShadow ='3px 5px 5px #0004';
        imgSeccIzq[i].style.transition = 'all 0.5s'
    })
}
//Efectos en la sección colaboradores
for (let i = 0; i < imgColaboradores.length; i++){
    imgColaboradores[i].addEventListener('mouseover',()=>{
        imgColaboradores[i].style.transform = 'scale(1.3)';
        imgColaboradores[i].style.transform = 'translateY(-30px)';
        imgColaboradores[i].style.cursor = 'pointer';
        imgColaboradores[i].style.transition = 'all 0.5s';
    })
}

for (let i = 0; i < imgColaboradores.length; i++){
    imgColaboradores[i].addEventListener('mouseout',()=>{
        imgColaboradores[i].style.transform = 'scale(1)';
        imgColaboradores[i].style.transform = 'translateY(0)';
        imgColaboradores[i].style.transition = 'all 0.5s';
    })
}





