const API_URL = "./data/plants.json";
//get data plants
async function getPlants() {
    try {
        const response = await fetch(API_URL);
        if (!response.ok) {
            throw new Error("Impossible de charger les plantes");
        }

        const data = await response.json();
        if (Array.isArray(data)) return data;
        if (Array.isArray(data?.plants)) return data.plants;
        return [];
    } catch (error) {
        console.error("Erreur dans getPlants :", error.message);
        Swal.fire({
            title: "Erreur de chargement des plantes",
            text: error.message,
            icon: "error",
            confirmButtonText: "OK",
            confirmButtonColor: "#ff0000",
        });
        return [];
    }
}

async function fetchVilles(nomVille) {
    const url = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(nomVille)}&count=10&language=fr&countryCode=MA`;
    const response = await fetch(url);
    const data = await response.json();
    return data.results || [];

}

async function fetchMeteo(latitude, longitude) {
    const url = `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,relative_humidity_2m,apparent_temperature,wind_speed_10m,precipitation&timezone=auto`; const response = await fetch(url);
    const data = await response.json();

    return data.current;
}