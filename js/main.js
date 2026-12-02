//affichage de la formulaire
const btnOvrt = document.getElementById("btn-ouverte");
const btnFrm = document.getElementById("btn-fermer");

btnOvrt.addEventListener('click', () => {
    dialog.showModal();
});
btnFrm.addEventListener('click', () => {
    dialog.close();
});

//affiche date d'aujourdh'ui
function afficherDate() {
    document.querySelector("#date span").textContent =
        new Date().toLocaleDateString("fr-FR");
}
afficherDate();

//affichage des plantes
function affichePlantes(data) {

    const container = document.querySelector(".plants-grid");
    const template = document.querySelector("#plant-template");

    container.innerHTML = "";

    data.plants.forEach(plant => {

        //copie de la card
        const card = template.content.cloneNode(true);

        //img
        const img = card.querySelector(".heroCard img");
        img.src = plant.image;
        img.alt = plant.name;

        //catgorie
        card.querySelector(".categorie p").textContent = plant.category;

        //infos
        card.querySelector(".title span").textContent = plant.name;
        card.querySelector(".title small").textContent = plant.scientificName;

        //conditions
        card.querySelector(".irrigation span").textContent = plant.watering;
        card.querySelector(".exposition span").textContent = plant.exposition;

        //stock et price
        card.querySelector(".quantity").textContent = plant.quantity;
        card.querySelector(".price").textContent = plant.price;

        const stockCritique = card.querySelector(".Stock-critique span");

        if (plant.quantity <= 5) {
            stockCritique.append("Stock Critique");
            card.querySelector(".Stock-critique").hidden = false;
        }
        container.appendChild(card);

    });
}

//initalisation d'app
async function initApp() {

    let plants = readPlant();

    if (plants.length === 0) {

        const data = await getPlants();

        plants = data.plants;

        savePlant(plants);
    }

    affichePlantes({ plants });
}

initApp();