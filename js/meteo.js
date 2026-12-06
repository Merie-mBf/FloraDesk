const inputVille = document.querySelector("#inputVille");
const listVilles = document.querySelector("#listVilles");
const temperature = document.querySelector("#tem strong");
const vent = document.querySelector(".vent strong");
const humidite = document.querySelector(".Humidite strong");
const precipitation = document.querySelector(".precipitations strong");
const conseilMeteo = document.querySelector("#conseilMeteo");
const meteoInfos = document.querySelector(".meteoInfos");
const iconeMeteo = document.querySelector("#iconeMeteo");
const loader = document.querySelector("#loader");
const messageErreur = document.querySelector(".msg-errur");
const descriptionMeteo = document.querySelector("#descriptionMeteo");
let villes = [];

inputVille.addEventListener("input", async () => {
    const nomVille = inputVille.value.trim();

    listVilles.innerHTML = "";
    messageErreur.textContent = "";

    if (nomVille.length < 2) {
        villes = [];
        loader.hidden = true;
        return;
    }

    try {
        loader.hidden = false;
        loader.textContent = "Recherche des villes...";

        villes = await fetchVilles(nomVille);

        villes.forEach(ville => {
            const option = document.createElement("option");
            option.value = ville.name;
            listVilles.appendChild(option);
        });

    } catch (error) {
        console.error(error);

    } finally {
        loader.hidden = true;
    }
});

inputVille.addEventListener("change", async () => {

    const villeChoisie = villes.find(
        ville => ville.name === inputVille.value
    );

     if (!villeChoisie) {
        messageErreur.textContent = "Ville introuvable. Veuillez choisir une ville valide.";
        return;
    }

    messageErreur.textContent = "";
    

    try {
        messageErreur.textContent = "";
        loader.hidden = false;
        loader.textContent = "Chargement de la météo...";

        const meteo = await fetchMeteo(
            villeChoisie.latitude,
            villeChoisie.longitude
        );

        saveVille(villeChoisie);

        temperature.textContent = `${meteo.temperature_2m} °C`;
        vent.textContent = `${meteo.wind_speed_10m} Km/h`;
        humidite.textContent = `${meteo.relative_humidity_2m} %`;
        precipitation.textContent = `${meteo.precipitation} mm`;

        conseilIconMeteo(meteo.weather_code);

    } catch (error) {
        messageErreur.textContent =
            "Impossible de charger la météo. Vérifiez votre connexion.";

    } finally {
        loader.hidden = true;
    }
});



function conseilIconMeteo(weatherCode) {
    if (weatherCode === 0) {
        iconeMeteo.className = "fa-solid fa-sun";
        descriptionMeteo.textContent = "Ensoleillé";

        conseilMeteo.innerHTML = `
            <i class="fa-solid fa-seedling"></i>
            <strong>Le conseil du jour :</strong>
            Temps ensoleillé. Vérifiez régulièrement l'humidité du sol.
        `;
    }

    else if (weatherCode >= 1 && weatherCode <= 3) {
        iconeMeteo.className = "fa-solid fa-cloud-sun";
        descriptionMeteo.textContent = "Partiellement nuageux";

        conseilMeteo.innerHTML = `
            <i class="fa-solid fa-seedling"></i>
            <strong>Le conseil du jour :</strong>
            Temps nuageux. Arrosez vos plantes selon leurs besoins.
        `;
    }

    else if (weatherCode === 45 || weatherCode === 48) {
        iconeMeteo.className = "fa-solid fa-smog";
        descriptionMeteo.textContent = "Brouillard";

        conseilMeteo.innerHTML = `
            <i class="fa-solid fa-seedling"></i>
            <strong>Le conseil du jour :</strong>
            Brouillard. Évitez l'excès d'arrosage.
        `;
    }

    else if ((weatherCode >= 51 && weatherCode <= 67) ||
        (weatherCode >= 80 && weatherCode <= 82)) {
        iconeMeteo.className = "fa-solid fa-cloud-rain";
        descriptionMeteo.textContent = "Pluie";

        conseilMeteo.innerHTML = `
           <i class="fa-solid fa-seedling"></i>
            <strong>Le conseil du jour :</strong>
            Pluie. Réduisez l'arrosage de vos plantes.
        `;
    }

    else if (weatherCode >= 71 && weatherCode <= 77) {
        iconeMeteo.className = "fa-solid fa-snowflake";
        descriptionMeteo.textContent = "Neige";

        conseilMeteo.innerHTML = `
            <i class="fa-solid fa-seedling"></i>
            <strong>Le conseil du jour :</strong>
            Temps neigeux. Protégez vos plantes du froid.
        `;
    }

    else if (weatherCode >= 95 && weatherCode <= 99) {
        iconeMeteo.className = "fa-solid fa-cloud-bolt";
        descriptionMeteo.textContent = "Orage";

        conseilMeteo.innerHTML = `
            <i class="fa-solid fa-seedling"></i>
            <strong>Le conseil du jour :</strong>
            Orage. Protégez vos plantes des fortes intempéries.
        `;
    }

    else {
        iconeMeteo.className = "fa-solid fa-cloud";
        descriptionMeteo.textContent = "Nuageux";

        conseilMeteo.innerHTML = `
            <i class="fa-solid fa-seedling"></i>
            <strong>Le conseil du jour :</strong>
            Surveillez régulièrement l'état de vos plantes.
        `;
    }
}


async function saveLastVille() {
    const ville = readVille();
    if (ville.length !== 0 && ville.name) {
        inputVille.value = ville.name;
        const meteo = await fetchMeteo(
            ville.latitude,
            ville.longitude
        );
        temperature.textContent = `${meteo.temperature_2m} °C`;
        vent.textContent = `${meteo.wind_speed_10m} Km/h`;
        humidite.textContent = `${meteo.relative_humidity_2m} %`;
        precipitation.textContent = `${meteo.precipitation} mm`;
        console.log("Weather code :", meteo.weather_code);
        conseilIconMeteo(meteo.weather_code);
    }
}
saveLastVille();
