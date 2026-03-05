const GEO_URL = "https://geocoding-api.open-meteo.com/v1/search?name=";
const WEATHER_URL = "https://api.open-meteo.com/v1/forecast";

export async function obtenerCoordenadas(ciudad) {

    try {

        const response = await fetch(`${GEO_URL}${ciudad}`);

        const data = await response.json();

        if (!data.results) {

            throw new Error("Ciudad no encontrada");

        }

        return data.results[0];

    } catch (error) {

        throw error;

    }

}

 export async function obtenerClima(lat, lon) {

    try {

        const response = await fetch(`${WEATHER_URL}?latitude=${lat}&longitude=${lon}&current_weather=true`);

        const data = await response.json();

        return data.current_weather;

    } catch (error) {

        throw error;

    }

}