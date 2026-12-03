
const pantalla= document.getElementById("tiempo")
const btnIniciar=document.getElementById("play")
const btnReset=document.getElementById("reset")
const btnPausa=document.getElementById("pausaCrono")
const iconoPlay = btnPausa.innerHTML
const iconoPausa = `
  <svg viewBox="0 0 16 16" width="16" height="16">
    <path fill="currentColor" d="M4 2h3v12H4zm5 0h3v12H9z"/>
  </svg>
`;
let comenzo=false
let inicio = 0;
let acumulado = 0;
let idIntervalo = null;

function iniciar() {
  if (idIntervalo !== null) return;
  comenzo=true
  inicio = performance.now();
  btnPausa.id = "pausaCrono";
  btnPausa.innerHTML = iconoPausa;

  idIntervalo = setInterval(() => {
    const transcurrido = acumulado + (performance.now() - inicio);
    pantalla.textContent = Math.floor(transcurrido / 1000);
  }, 100);

}

function pausa() {
  if (idIntervalo !== null) {
    acumulado += performance.now() - inicio;
    clearInterval(idIntervalo);
    idIntervalo = null;
  }

  btnPausa.id = "playCrono";
  btnPausa.innerHTML = iconoPlay;
}

function play() {
if(comenzo===true)
  iniciar();
}

function reset() {
  pausa();
  acumulado = 0;
  comenzo=false
  pantalla.textContent = 0;
}
btnIniciar.addEventListener("click", iniciar);

btnPausa.addEventListener("click", () => {
  if (btnPausa.id === "playCrono") {
    play();
  } else {
    pausa();
  }
});

btnReset.addEventListener("click", reset);