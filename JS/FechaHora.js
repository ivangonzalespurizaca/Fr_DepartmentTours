let fecha = document.getElementById('fecha')
let hora = document.getElementById('hora')

function Fecha(){
    let f = new Date();
    let dia = f.getDate();
    let mes = f.getMonth()+1;
    let año = f.getFullYear();
    fecha.innerHTML= dia +'/'+ mes +'/'+ año;
    setTimeout (fecha, 1000);
}

function Hora(){
    let hour = new Date();
    let h = hour.getHours();
    let m = hour.getMinutes();
    let s = hour.getSeconds();
    let ampm = 'AM'
    if (h > 11) ampm = 'PM';
    if (h >= 13) h = h - 12;
    if (h === 0) h = 12;
    if (h < 10) h = '0'+h;
    if (m < 10) m = '0'+m;
    if (s < 10) s = '0'+s;
    hora.innerHTML = h + ':' + m + ':' + s + ' ' + ampm;
    setTimeout (Hora, 1000);
}

document.body.setAttribute('onload', 'Fecha(), Hora()');