const banner = document.getElementsByClassName('imgBanner');

function desvanecerBanner1(){
    banner[1].style.opacity='1';
    banner[1].style.transition = 'none';

    banner[0].style.opacity = '0';
    banner[0].style.transition = 'all 2s';

    setTimeout (desvanecerBanner2, 6000)
}

function desvanecerBanner2(){
    banner[1].style.opacity = '0';
    banner[1].style.transition = 'all 2s';

    setTimeout (restablecerBanner1, 6000)
}

function restablecerBanner1(){
    banner[0].style.opacity='1';
    banner[0].style.transition = 'all 2s';

    setTimeout (desvanecerBanner1, 6000);
}

setTimeout(desvanecerBanner1, 4000);