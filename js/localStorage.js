const PLANT_KEY = "cartPlants";
const VILLE_KEY = "villeChoisi";

function readPlant() {
    return JSON.parse(localStorage.getItem(PLANT_KEY)) || [];
}

function savePlant(Plants) {
    localStorage.setItem(PLANT_KEY, JSON.stringify(Plants))
}

function readVille() {
    return JSON.parse(localStorage.getItem(VILLE_KEY)) || [];
}

function saveVille(Villes) {
    localStorage.setItem(VILLE_KEY, JSON.stringify(Villes))
}