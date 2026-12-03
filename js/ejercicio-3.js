let contador=0
document.getElementById("btnTareas").addEventListener("click", () => {

  const input= document.querySelector('[aria-describedby="input-tareas"]')
  const tarea =input.value.trim()
  if(tarea===""){
    alert("Por favor ingrese algo")
    input.focus()
    return
  }
  const cuadroTareas = document.getElementById("tareas");
  const li = document.createElement("li");
  const botonTarea = document.createElement("button");
  li.textContent = tarea;
  li.classList.add("list-group-item");
  li.classList.add("d-flex")
  li.classList.add("justify-content-between")
  li.classList.add("my-3")
  cuadroTareas.appendChild(li);

  botonTarea.type = "button";
  botonTarea.classList.add("btn")
  botonTarea.classList.add("btn-outline-danger")
  botonTarea.textContent = "Eliminar";
  li.appendChild(botonTarea); 
  
  botonTarea.addEventListener("click", (evento) => {
    const li = evento.currentTarget.closest("li");
  li.remove();
  
})
input.value=""
})
