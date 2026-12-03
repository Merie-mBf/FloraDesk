const Form = document.querySelector("#Form");
const NomC = document.querySelector("#NomC");
const NomS = document.querySelector("#NomS");
const Prix = document.querySelector("#Prix");
const Quantité = document.querySelector("#Quantité");
const ImageUrl = document.querySelector("#imageUrl");

function createId() {

  const Plants = readPlant();

  let ids = Plants.map(function (plant) {
    return Number(plant.id.split("-")[1]);
  });

  let maxId = Math.max(0, ...ids);

  return "plt-" + (maxId + 1);
}

function ajouterPlante() {

  const Plants = readPlant();

  const newPlant = {
    id: createId(),
    name: NomC.value,
    scientificName: NomS.value,
    category: Catégorie.value,
    exposition: Exposition.value,
    watering: Irrigation.value,
    quantity: Number(Quantité.value),
    price: Number(Prix.value),
    image: ImageUrl.value
  };

  Plants.push(newPlant);
  savePlant(Plants);

}
Form.addEventListener("submit", function (event) {

  event.preventDefault();

  ajouterPlante();

  affichePlantes(readPlant());

  calculeKPIS();
});
