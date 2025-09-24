let integrantes = [];

function agregarAmigo() {
    let input = document.getElementById('amigo');

    let nombres = input.value.trim();

    if (nombres === '') {
        alert('INGRESA UN NOMBRE.');
        return;
    };

        integrantes.push(nombres);

        input.value = '';


    nombresIngresados();

    console.log ( integrantes);
}




function nombresIngresados() {

    let lista = document.getElementById('listaAmigos');

    lista.innerHTML = '';


    for ( let i = 0; i < integrantes.length; i++) {

        let li = document.createElement('li');

        li.textContent = integrantes[i];

        lista.appendChild(li);
    }
}

console.log(integrantes);

console.log(integrantes.length);

function sortearAmigo() {

    if (integrantes.length === 0){

        alert ('AGREAGA UN NOMBRE ANTES DE SORTEAR');

        return;
    }
    
    let numeroAleatorio = Math.floor(Math.random () * integrantes.length);

    let amigoSeleccionado = integrantes[ numeroAleatorio];


    let resultado = document.getElementById('resultado');

    resultado.innerHTML = '<li>' + amigoSeleccionado + '</li>' ;

};


