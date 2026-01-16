const tituloPrincipal = document.getElementById('tituloPrincipal');

function aumenta(){
    tituloPrincipal.style.opacity='1';
    tituloPrincipal.style.transform='scale(1.1)';
    tituloPrincipal.style.transition='all 3s';
setTimeout(reduce, 2000);
}

function reduce(){
    
    tituloPrincipal.style.transform='scale(1)';
    tituloPrincipal.style.transition='all 3s';
setTimeout(aumenta, 2000);
}

setTimeout(aumenta, 200);
