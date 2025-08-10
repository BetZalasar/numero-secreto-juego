
let numeroSecreto = 0;
let intentos = 0;
let listaNumerosSorteados = [];
let numeroMaximo = 10;


function asignarTextoElemento (elemento, texto) {
    let elementoHtml = document.querySelector(elemento);
    elementoHtml.innerHTML = texto;
}

function verificarIntento() {
    let numeroUsuario = parseInt(document.getElementById("valorUsuario").value);

    console.log(numeroSecreto);
    if (numeroUsuario==numeroSecreto) {
        asignarTextoElemento('p', `¡Felicidades! Adivinaste el número secreto en ${intentos} ${(intentos===1) ? 'vez' : 'veces' }.`);
        document.getElementById("reiniciar").removeAttribute("disabled");
    } else {
        if (numeroUsuario>numeroSecreto) {
            asignarTextoElemento('p', 'El número secreto es menor'); 
        }else 
        {
            asignarTextoElemento('p', 'El número secreto es mayor');
        } 
        intentos++;
        limpiarCaja();
    }
    return;
}

asignarTextoElemento('h1', 'Juego del Numero Secreto.');
asignarTextoElemento('p', 'Adivina un número entre 1 y 10.');

function limpiarCaja () {
    //let valorCaja = document.querySelector('#valorUsuario');
    //valorCaja.value = '';
    document.querySelector('#valorUsuario').value = '';

}

function condicionesIniciales() {
asignarTextoElemento('h1', 'Juego del Numero Secreto.');
asignarTextoElemento('p', `Adivina un número entre 1 y ${numeroMaximo}.`);
numeroSecreto = generarNumeroSecreto();
intentos = 1;
    
}
function reiniciarJuego() {
    limpiarCaja();
    condicionesIniciales();
    document.querySelector('#reiniciar').setAttribute ("disabled", "true");
}
function generarNumeroSecreto() {
   let numeroGenerado = Math.floor(Math.random() * numeroMaximo) + 1;
   console.log(numeroGenerado);
   console.log(listaNumerosSorteados);
    if (listaNumerosSorteados.length === numeroMaximo) {
        asignarTextoElemento('p', 'Todos los números ya han sido sorteados.');
        }
        else{
   if (listaNumerosSorteados.includes(numeroGenerado)) 
    {
       return generarNumeroSecreto();
   
    } else {
        listaNumerosSorteados.push(numeroGenerado);
        return numeroGenerado;
    }
}
}

condicionesIniciales();