const personas=[]
let confirmar=true
let nombre=""
let edad=0
let dni=0 
let sexo=0
let peso=0
let altura=0
texto=document.getElementById("pantalla")
document.getElementById("btnNombre").addEventListener("click", () => {
      const nombre = document.querySelector('[aria-label="Dime tu nombre"]').value.trim();
       if(!isNaN(nombre))
        {alert("Ingrese un nombre valido")} 
       nombre.form.reset()
      })
      document.getElementById("btnEdad").addEventListener("click", () => {
        const edad = document.querySelector('[aria-label="Dime tu edad"]').valueAsNumber;
        if(isNaN(edad)||edad<1)
        {alert("Ingrese un numero valido")}
       edad.form.reset()
      })
      document.getElementById("btnAltura").addEventListener("click", ()=>{
        const altura = document.querySelector('[aria-label="Dime tu altura(cm)"]').value.trim();
        if(isNaN(Number(altura))||altura<1)
        {alert("Ingrese un numero valido")}
        altura.form.reset()
      })
      sexo=("Dime tu sexo M o H ").toUpperCase()
      if(sexo.toUpperCase()!=="MUJER"&&sexo.toUpperCase()!=="HOMBRE")
        {alert("Ingrese una opcion valida")}
      document.getElementById("btnPeso").addEventListener("click", ()=>{
        const peso = document.querySelector('[aria-label="Dime tu peso(kg)"]').value.trim();
        if(isNaN(Number(peso))||peso<1)
        {alert("Ingrese un peso valido")}
        peso.form.reset()
      })
function hacerPersona(){
      const persona={
        nombre:nombre,
        edad:edad,
        dni:edad,
        sexo:sexo,
        peso:peso,
        altura:altura,
        imprimir: function imprimir(){
          const info= document.getElementById("mostrarInformacion")
          info.textContent+=`

          <h2>Informacion de la persona</h2>
          <p>Nombre: ${this.nombre}</p>
          <p>Edad: ${this.edad}</p>
          <p>Sexo: ${this.sexo}</p>
          <p>Altura: ${this.altura}</p>
          <p>Peso: ${this.peso}</p>
          ` },
        mostrarGen: function mostrarGen(){
          const genId=document.getElementById("mostrarGeneracion")
          const gen=2026-this.edad
          switch (true) {
            case gen >= 2025 && gen <= 2039:
             genId.textContent += `<p>${this.nombre} eres generación Beta y tu rasgo es la Adaptabilidad</p>`
              break
            case gen >= 2011 && gen <= 2024:
               genId.textContent += `<p>${this.nombre} eres generación Alfa y tu rasgo es la Hiperconectividad</p>`
                break

            case gen >= 1994 && gen <= 2010:
               genId.textContent += `<p>${this.nombre} eres generación Z y tu rasgo es la Irreverencia</p>`

                break
            case gen >= 1981 && gen <= 1993:
               genId.textContent += `<p>${this.nombre} eres Millennial y tu rasgo es la Frustración</p>`
                break
            case gen >= 1969 && gen <= 1980:
               genId.textContent += `<p>${this.nombre} eres generación X y tu rasgo es la Obsesión por el éxito</p>`
                break

            case gen >= 1949 && gen <= 1968:
               genId.textContent += `<p>${this.nombre} eres Baby Boom y tu rasgo es la Ambición</p>`
                break
            case gen >= 1930 && gen <= 1948:
               genId.textContent += `<p>${this.nombre} eres generación Silent y tu rasgo es la Austeridad</p>`
                break
            default:
               genId.textContent += `<p>${this.nombre}: no se encontró una generación para el año ${gen}</p>`
                break
}
        },
        esMayor: function esMayor(){
          const mayor=document.getElementById("mostrarMayoria")
          if(this.edad>=18){
           mayor.textContent+=`
            <p>${this.nombre} eres mayor de edad</p>`
          }
          else{
           mayor.textContent+=`
            <p>${this.nombre} eres menor de edad</p>`
          }
        },
        generarDni: function generarDni(){
          dni= Math.floor(Math.random() * (99999999 - 10000000 + 1) + 10000000)
          info.textContent+=`
            <p>${this.nombre} tu DNI es: ${this.dni}</p>`
        }

      }
      personas.push(persona)
    }
function seguir(siono){
  resultado=confirm("desea continuar sus operaciones?")
  if(resultado==true){
    return siono=true
  }
  else{
    return siono=false
  }
}
do{
  hacerPersona()
  confirmar=seguir()
}while(confirmar===true)

      for (let i = 0; i < personas.length; i++) {
      personas[i].imprimir()
}

      for (let i = 0; i < personas.length; i++) {
      personas[i].mostrarGen()
}
      for (let i = 0; i < personas.length; i++) {
      personas[i].esMayor()}
      for (let i = 0; i < personas.length; i++) {
      personas[i].generarDni()}
console.log(productos)
for (let i = 0; i < productos.length; i++) {
  productos[i].imprimir();
}
document.getElementById("btnMostrar").addEventListener(click, hacerPersona.imprimir)
document.getElementById("btnGen").addEventListener(click, hacerPersona.mostrarGen)
document.getElementById("btnMayor").addEventListener(click, hacerPersona.esMayor)
document.getElementById("btnDni").addEventListener(click, hacerPersona.generarDni)