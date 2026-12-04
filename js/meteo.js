const inputVille = document.querySelector("#inputVille");
const listVilles = document.querySelector("#listVilles");
const temperature = document.querySelector("#tem strong");
const vent = document.querySelector(".vent strong");
const humidite = document.querySelector(".Humidite strong");
const precipitation = document.querySelector(".precipitations strong");


let villes = [];

inputVille.addEventListener("input", async () => {
    const nomVille = inputVille.value.trim();
    if (nomVille.length <= 2) {
        listVilles.innerHTML = "";
        return;
    }
    villes = await fetchVilles(nomVille);
    listVilles.innerHTML = "";

    villes.forEach(ville => {
        const option = document.createElement("option");
        option.value = ville.name;
        listVilles.appendChild(option);
    });

});



inputVille.addEventListener("change", async () => {
    const villeChoisie = villes.find(ville => ville.name === inputVille.value);
    const meteo = await fetchMeteo(
        villeChoisie.latitude,
        villeChoisie.longitude
    );
    console.log(meteo)
    temperature.textContent = `${meteo.temperature_2m} °C`;
    vent.textContent = `${meteo.wind_speed_10m} Km/h`;
    humidite.textContent = `${meteo.relative_humidity_2m} %`;
    precipitation.textContent = `${meteo.precipitation} mm`;
});
