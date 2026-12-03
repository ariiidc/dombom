function reloj(){
    const ahoraH= new Date()
    let ampm=""
    const h =String(ahoraH.getHours()).padStart(2,"0")
    const m =String(ahoraH.getMinutes()).padStart(2,"0")
    const s =String(ahoraH.getSeconds()).padStart(2,"0")
    if(h>12){
        ampm="PM"
    }
    else{
        ampm="AM"
    }
    document.getElementById('hora').innerHTML= `${h}:${m}:${s}<small>${ampm}<small>`;
}
function fecha(){
    const ahoraD= new Date()
    document.getElementById('fecha').textContent = ahoraD.toLocaleDateString("es-AR",{
        weekday:"long",
        day:"numeric",
        month:"long",
        year:"numeric"
    });
}
setInterval(reloj,1000)
reloj()

setInterval(fecha,86400000)
fecha()