import {obtenerCoordenadas, obtenerClima} from "./services.js";
import {mostrarClima, mostrarError} from "./ui.js";

const form = document.getElementById("form-clima");

form.addEventListener("submit", async (e)=>{

e.preventDefault();

const ciudad = document.getElementById("ciudad").value;

try{

const datosCiudad = await obtenerCoordenadas(ciudad);

const clima = await obtenerClima(
datosCiudad.latitude,
datosCiudad.longitude
);

mostrarClima(datosCiudad.name, clima);

}catch(error){

mostrarError("No se pudo encontrar la ciudad");

}

});