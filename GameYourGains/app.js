const boton = document.querySelector("#comenzar-entrenamiento");
let entrenamientoactivo=false;

const entrenamientoscompletados = document.querySelector("#entrenamientos-completados");
const entrenamientosguardados = localStorage.getItem("contadorentrenamientos"); //Podría tener otro nombre, pero por comodidad ponemos este mismo
let contadorentrenamientos = Number(entrenamientosguardados ?? 0);

function iniciarentrenamiento(){
    if(entrenamientoactivo){
        entrenamientoactivo=false;
        boton.textContent="Empezar entrenamiento";
        contadorentrenamientos = contadorentrenamientos+1;
        localStorage.setItem("contadorentrenamientos", String(contadorentrenamientos)); //Se guarda en la variable dentro del storage y se mete como valor el del contador
        entrenamientoscompletados.textContent = contadorentrenamientos;

    }
    else{
        boton.textContent="Terminar entrenamiento";
        entrenamientoactivo=true;
    }
}

boton.addEventListener("click", iniciarentrenamiento);
