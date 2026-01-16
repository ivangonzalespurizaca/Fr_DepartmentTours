const   ContFullImagen = document.getElementById('fullImgBox');
const   fullImagen = document.getElementById('img-element');
const   derechaBtn = document.getElementById('right-btn');
const   izquierdaBtn = document.getElementById('left-btn');
const   cerrarBtn = document.getElementById('closeImg');
const   listaImg = document.getElementsByClassName('img');
let     indexImg; 

//Mostrar el contenedor oculto al dar click a una imagen
for (let i = 0; i < listaImg.length; i++){
    listaImg[i].addEventListener('click', ()=>{
        indexImg = i;
        ContFullImagen.style.display = 'flex';
        fullImagen.src = listaImg[i].src;
    });
}

//Desplazarse hacia la derecha
derechaBtn.addEventListener('click', ()=>{
    if (indexImg >= listaImg.length-1){
        indexImg = -1;
    }
    indexImg++;
    fullImagen.src = listaImg[indexImg].src;
})

//Desplazarse hacia la izquierda
izquierdaBtn.addEventListener('click', ()=>{
    if (indexImg <= 0){
        indexImg = listaImg.length;
    }
    indexImg--;
    fullImagen.src = listaImg[indexImg].src;
} 
)

//Cerrar la imagen seleccionada
cerrarBtn.addEventListener('click', ()=> 
    ContFullImagen.style.display='none');


//Efectos al pasar el mouse encima de una imagen
for(let x=0; x < listaImg.length; x++){
    listaImg[x].addEventListener('mouseover', ()=>{
        listaImg[x].style.transform = 'scale(1.08)';
        listaImg[x].style.transition = 'all 1s';
    });

    listaImg[x].addEventListener('mouseout', ()=>{
        listaImg[x].style.transform = 'scale(1.0)';
        listaImg[x].style.transition = 'all 1s';
    });
}

//Efectos al pasar el mouse encima de los botones de la galeria
function aumentar(x){
    x.style.transform='scale(1.5)'
    x.style.transition='all 1s'
}

function disminuir(x){
    x.style.transform='scale(1.0)'
    x.style.transition='all 1s'
}

derechaBtn.setAttribute('onmouseover','aumentar(this)'); 
derechaBtn.setAttribute('onmouseout','disminuir(this)');

izquierdaBtn.setAttribute('onmouseover','aumentar(this)'); 
izquierdaBtn.setAttribute('onmouseout','disminuir(this)');

cerrarBtn.setAttribute('onmouseover','aumentar(this)'); 
cerrarBtn.setAttribute('onmouseout','disminuir(this)');

