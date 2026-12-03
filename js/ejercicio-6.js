const pantalla = document.getElementById("tempo");
const btnIniciar = document.getElementById("playTemp");
const btnReset = document.getElementById("resetTemp");
const btnPausa = document.getElementById("pausaTemp");
const iconoPlay = btnPausa.innerHTML;
const iconoPausa = `
  <svg viewBox="0 0 16 16" width="16" height="16">
    <path fill="currentColor" d="M4 2h3v12H4zm5 0h3v12H9z"/>
  </svg>
`;
let comenzo = false;
let inicio = 0;
let idIntervalo = null;
let respuestaTemp=0

function iniciar() {
  if (!comenzo) {
  const segundos = Number(document.getElementById("Temporizador").value.trim());

  if (!Number.isFinite(segundos) || segundos <= 0) {
    alert("Ingresá una cantidad de segundos mayor que cero");
    return;
  }

  respuestaTemp = segundos * 1000;
  comenzo = true;
  pantalla.textContent = segundos;
}
  if (idIntervalo !== null) {
    return;
  }
  comenzo = true;
  inicio = performance.now();
  btnPausa.id = "pausaTemp";
  btnPausa.innerHTML = iconoPausa;

  idIntervalo = setInterval(() => {
    const transcurrido = respuestaTemp - (performance.now() - inicio);

    if (transcurrido <= 0) {
      reset();
      return;
    }

    pantalla.textContent = Math.ceil(transcurrido / 1000);
  }, 100);
}

function pausa() {
  if (idIntervalo !== null) {
    respuestaTemp += performance.now() - inicio;
    clearInterval(idIntervalo);
    idIntervalo = null;
  }

  btnPausa.id = "playTemp";
  btnPausa.innerHTML = iconoPlay;
}

function play() {
  if (comenzo === true) iniciar();
}

function reset() {
  pausa();
  respuestaTemp = 0;
  comenzo = false;
  pantalla.textContent = 0;
}
btnIniciar.addEventListener("click", iniciar);

btnPausa.addEventListener("click", () => {
  if (btnPausa.id === "playTemp") {
    play();
  } else {
    pausa();
  }
});

btnReset.addEventListener("click", reset);
