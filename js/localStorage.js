const PLANT_KEY = "cartPlants";

function readPlant() {
    return JSON.parse(localStorage.getItem(PLANT_KEY)) || [];
}

function savePlant(Plants) {
    localStorage.setItem(PLANT_KEY, JSON.stringify(Plants))
}