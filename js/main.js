const btnOvrt = document.getElementById("btn-ouverte");
const btnFrm = document.getElementById("btn-fermer");
const selectCategory = document.querySelector("#filter");
const Catégorie = document.querySelector("#CategorieForm");
const Exposition = document.querySelector("#Exposition");
const Irrigation = document.querySelector("#Irrigation");

//affichage de la formulaire
btnOvrt.addEventListener("click", () => {
    idPlantModifier = null;

    Form.reset();
    effacerErreurs();

    document.querySelector("#btn-enregistrer").textContent = "Enregistrer";

    dialog.showModal();
});
btnFrm.addEventListener("click", () => {
    Form.reset();
    effacerErreurs();

    idPlantModifier = null;

    document.querySelector("#btn-enregistrer").textContent = "Enregistrer";

    dialog.close();
});



//affichage date d'aujourdh'ui
function afficherDate() {
    document.querySelector("#date span").textContent = new Date().toLocaleDateString("fr-FR");
}
afficherDate();

//affichage des plantes
function affichePlantes(plantes) {

    const container = document.querySelector(".plants-grid");
    const template = document.querySelector("#plant-template");

    container.innerHTML = "";

    plantes.forEach(plant => {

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

        //data-id btn supprimer et modifier
        card.querySelector(".btn-supprimer").dataset.id = plant.id;
        card.querySelector(".btn-modifier").dataset.id = plant.id;

        const stockCritique = card.querySelector(".Stock-critique span");

        if (plant.quantity <= 5) {
            stockCritique.append("Stock Critique");
            card.querySelector(".Stock-critique").hidden = false;
        }
        container.appendChild(card);
    });

}

//references Ki7seb ch7al men plante f l'liste ba9i 3endha stock (quantity > 0)
// Calcule des KPIs
function calculeKPIS() {

    const plants = readPlant();

    const references = plants.filter(plant => plant.quantity > 0).length;

    const quantiteTotale = plants.reduce((total, plant) => {
        return total + Number(plant.quantity);
    }, 0);

    const valeurTotale = plants.reduce((total, plant) => {
        return total + (Number(plant.quantity) * Number(plant.price));
    }, 0);
    console.log(valeurTotale)
    document.querySelector("#references-stock strong").textContent = references;

    document.querySelector("#quantite-unites strong").textContent = quantiteTotale;

    document.querySelector("#totale-inventaire strong").textContent = valeurTotale;
}


//remplir les selects
function remplirSelect(property, select) {

    const plants = readPlant();
    let values = [];

    plants.forEach(function (plant) {

        if (!values.includes(plant[property])) {

            values.push(plant[property]);

            let option = document.createElement("option");

            option.value = plant[property];
            option.textContent = plant[property];

            select.appendChild(option);
        }

    });
}



//initalisation d'app
async function initApp() {
    let plants = readPlant();

    if (plants.length === 0) {
        plants = await getPlants();
        if (plants.length > 0) {
            savePlant(plants);
        }
    }
    affichePlantes(plants);
    calculeKPIS();
    remplirSelect("category", selectCategory);
    remplirSelect("category", Catégorie);
    remplirSelect("exposition", Exposition);
    remplirSelect("watering", Irrigation);
}
initApp();