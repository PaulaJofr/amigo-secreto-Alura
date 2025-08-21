//Array
let ListaAmigoSecreto =[]

//HTML
let parrafo =document.querySelector("h1")
parrafo.innerHTML = "juego del amigo secreto !";

let sectiontext= document.querySelector('h2')
sectiontext.innerHTML = 'ingrese un nombre por favor';

//agregar amigo secreto
function agregarAmigo() {
    let nombre = document.querySelector("#amigo").value.trim();
    if (nombre.length === 0) {
        alert("Ingresa un nombre");
    } else if (ListaAmigoSecreto.some(amigo => amigo.toLowerCase() === nombre.toLowerCase())) {
        alert("Ese nombre ya está en la lista");
    } 
    //mostrar en la lista
    ListaAmigoSecreto.push(nombre);
    let contenedorLista= document.querySelector("#listaAmigos")
    contenedorLista.innerHTML= ListaAmigoSecreto
    .map (amigo => `<li>${amigo}</li>`)
    .join('')
    document.querySelector("#amigo").value = ""; // limpiar input
}

//validar la lista
function validarSiHayAmigo(){
    if (ListaAmigoSecreto.length === 0){
        alert ("no hay amigos en la lista");
        return false;
    } else {
        return true;
    }
}

//sortear amigo
function sortearAmigo() {
    if (ListaAmigoSecreto.length === 0) {
        alert("No hay amigos en la lista");
        return;
    }

    let amigoSorteado = ListaAmigoSecreto[Math.floor(Math.random() * ListaAmigoSecreto.length)];

    // Mostrar el resultado en pantalla
    document.querySelector("#resultado").textContent = "El amigo secreto es: " + amigoSorteado;

    // Deshabilitar el botón después de sortear
    document.querySelector(".button-draw").setAttribute("disabled", "true");
}
