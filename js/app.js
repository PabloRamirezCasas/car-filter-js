const resultado = document.querySelector("#resultado"); //Creamos el DIV contenedor

const max = new Date().getFullYear(); //Obtenemos el año actual de manera dinámica
const min = max - 10;
const year = document.querySelector('#year');
const marca = document.querySelector('#marca');
const minimo = document.querySelector('#minimo');
const maximo = document.querySelector('#maximo');
const puertas = document.querySelector('#puertas');
const transmision = document.querySelector('#transmision');
const color = document.querySelector('#color');
const datosBusqueda = {

    marca: '',
    year: '',
    minimo: '',
    maximo: '',
    puertas: '',
    transmision: '',
    color: '',
}


document.addEventListener("DOMContentLoaded", () => {
  mostrarAutos(autos); // Función que muestra los autos en el HTML
  llenarSelect(); // Llena el select con el año hasta 10 años menos de manera dinámica
});

marca.addEventListener('change' , e =>{
    datosBusqueda.marca = e.target.value;
    filtrarAuto();
})

year.addEventListener('change' , e =>{
    datosBusqueda.year = parseInt(e.target.value);
    filtrarAuto();
})
minimo.addEventListener('change' , e =>{
    datosBusqueda.minimo = parseInt(e.target.value);
    filtrarAuto();
})
maximo.addEventListener('change' , e =>{
    datosBusqueda.maximo = parseInt(e.target.value);
    filtrarAuto();
})
puertas.addEventListener('change' , e =>{
    datosBusqueda.puertas = parseInt(e.target.value);
})
transmision.addEventListener('change' , e =>{
    datosBusqueda.transmision = e.target.value;
})
color.addEventListener('change' , e =>{
    datosBusqueda.color = e.target.value;
    console.log(datosBusqueda)
})

function filtrarAuto() {
    const resultado = autos.filter(filtrarMarca).filter(filtrarYear).filter(filtrarMinimo).filter(filtrarMaximo);
    limpiarHTML();
    mostrarAutos(resultado);
    console.log(resultado); 
    console.log(datosBusqueda);
}

function filtrarMarca (auto) {
    
    if(datosBusqueda.marca) {
         return auto.marca === datosBusqueda.marca;
    }
    return auto;
}

function filtrarYear (auto) {
    
    if(datosBusqueda.year) {
         return auto.year === datosBusqueda.year;
    }
    return auto;
}
function filtrarMinimo(auto) {

    if(datosBusqueda.minimo){
        return auto.precio >= datosBusqueda.minimo; 
    }
    return auto;
}

function filtrarMaximo(auto) {

    if(datosBusqueda.maximo){
        return auto.precio <= datosBusqueda.maximo; 
    }
    return auto;
}
function mostrarAutos(autos) {
  //marca, modelo, year, puertas, transmisión, precio y color (esto mediante ‘Destructuring’)
  autos.forEach((auto) => {
    const textoAuto = document.createElement("P");
    const { marca, modelo, year, puertas, transmision, precio, color } = auto;

    textoAuto.textContent = `${marca} - ${modelo} - ${year} - ${puertas} - ${transmision} - ${precio} - ${color} `; //Destructuring al objeto 'auto'

    resultado.appendChild(textoAuto);
  });
}

function llenarSelect () {
    
    for(let i = max; i >= min; i--) {
        const opcion = document.createElement('OPTION');
        opcion.value = i;
        opcion.textContent = i; 
        year.appendChild(opcion);
    }
}

function limpiarHTML() {
    resultado.textContent = '';
}