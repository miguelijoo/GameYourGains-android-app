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
    if(entrenamientoactivo){ //El entrenamiento está en curso y se le da clic a "terminar entrenamiento"
        entrenamientoactivo=false;
        boton.textContent="Empezar entrenamiento"; //Se cambia el texto a comenzar entrenamiento
        contadorentrenamientos = contadorentrenamientos+1;
        localStorage.setItem("contadorentrenamientos", String(contadorentrenamientos)); //Se guarda en la variable dentro del storage y se mete como valor el del contador
        entrenamientoscompletados.textContent = contadorentrenamientos; //Se cambia el texto en la parte de html con la id correspondiente
        nivel = calcularnivel(contadorentrenamientos); //Se llama a calcularnivel
        localStorage.setItem("contadorniveles", nivel); //Se guarda en esa variable de localstorage
        nivelesadquiridos.textContent = nivel; //Se cambia el texto de los niveles en el html
        let sesion = { //Dato compuesto con el contador y el nombre
            numero: contadorentrenamientos,
            nombre: "Tirón y front lever",
        };
        histsesiones.push(sesion); //Se envía al fondo del array que sirve como historial de sesiones
        ultimases.textContent="#"+sesion.numero+" · "+sesion.nombre; //Se cambia el texto de la última sesión a esto
        console.table(histsesiones); //En la consola del navegador hay una tabla con el historial completo OJO: aplica a la sesión actual del navegador, una vez se sale, esta tabla de consola no se guarda
    }
    else{ //Se hace clic en empezar entrenamiento cuando pone "comenzar entrenamiento"
        boton.textContent="Terminar entrenamiento";
        entrenamientoactivo=true;
    }
}

function calcularnivel(contador){ //Se asigna nivel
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
