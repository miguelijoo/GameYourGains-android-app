const boton = document.querySelector("#comenzar-entrenamiento");

function iniciarentrenamiento(){
    boton.textContent = "Entrenamiento iniciado";
}

boton.addEventListener("click", iniciarentrenamiento);