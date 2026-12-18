const boton = document.querySelector("#comenzar-entrenamiento");
let entrenamientoactivo=false;
//Entrenamientos
const entrenamientoscompletados = document.querySelector("#entrenamientos-completados");
const entrenamientosguardados = localStorage.getItem("contadorentrenamientos"); //Podría tener otro nombre, pero por comodidad ponemos este mismo
let contadorentrenamientos = Number(entrenamientosguardados ?? 0);
entrenamientoscompletados.textContent = contadorentrenamientos;
//Niveles
const nivelesadquiridos = document.querySelector("#niveles");
const nivelesguardados = localStorage.getItem("contadorniveles");
let contadorniveles = Number(nivelesguardados ?? 0);
let nivel = calcularnivel(contadorentrenamientos);
nivelesadquiridos.textContent = nivel;
//Última sesión
const ultimases = document.querySelector("#ultima-sesion");
//Historial de sesiones
const histsesiones=[];

function iniciarentrenamiento(){
    if(entrenamientoactivo){
        entrenamientoactivo=false;
        boton.textContent="Empezar entrenamiento";
        contadorentrenamientos = contadorentrenamientos+1;
        localStorage.setItem("contadorentrenamientos", String(contadorentrenamientos)); //Se guarda en la variable dentro del storage y se mete como valor el del contador
        entrenamientoscompletados.textContent = contadorentrenamientos;
        nivel = calcularnivel(contadorentrenamientos);
        localStorage.setItem("contadorniveles", nivel);
        nivelesadquiridos.textContent = nivel;
        let sesion = {
            numero: contadorentrenamientos,
            nombre: "Tirón y front lever",
        };
        histsesiones.push(sesion);
        ultimases.textContent="#"+sesion.numero+" · "+sesion.nombre;
        console.table(histsesiones);
    }
    else{
        boton.textContent="Terminar entrenamiento";
        entrenamientoactivo=true;
    }
}

function calcularnivel(contador){
    if(0<=contador && contador<=2){
        return 1;
    }
    else if(3<=contador && contador<=5){
        return 2;
    }
    else if(contador>=6){
        return 3;
    }
}

boton.addEventListener("click", iniciarentrenamiento);
