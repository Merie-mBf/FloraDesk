const Form = document.querySelector("#Form");
const NomC = document.querySelector("#NomC");
const NomS = document.querySelector("#NomS");
const Prix = document.querySelector("#Prix");
const Quantité = document.querySelector("#Quantité");
const ImageUrl = document.querySelector("#imageUrl");
const container = document.querySelector(".plants-grid");

//Ajoute de plante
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

    const resultat = validerForm(
        NomC.value.trim(),
        NomS.value.trim(),
        Quantité.value,
        Prix.value,
        Catégorie.value,
        Exposition.value,
        Irrigation.value,
        ImageUrl.value.trim()
    );

    if (resultat) {

        ajouterPlante();

        affichePlantes(readPlant());

        calculeKPIS();

        dialog.close();
    }

});


//Suppression d'une plante
function filterPlanteParId(id) {
  const plants = readPlant();
  return plants.filter(plant => plant.id != id);
}

function supprimerPlante(id) {

  Swal.fire({
    title: "Êtes-vous sûr ?",
    text: "Cette plante sera supprimée définitivement !",
    icon: "warning",
    showCancelButton: true,
    confirmButtonColor: "#2f6f3a",
    cancelButtonColor: "#c0392b",
    confirmButtonText: "Oui, supprimer !",
    cancelButtonText: "Annuler"
  }).then((result) => {

    if (result.isConfirmed) {

      const PlantsFltr = filterPlanteParId(id);

      savePlant(PlantsFltr);

      affichePlantes(readPlant());

      calculeKPIS();

      Swal.fire({
        title: "Supprimée !",
        text: "La plante a été supprimée avec succès.",
        icon: "success"
      });
    }
  });
}

container.addEventListener("click", function (event) {

  const button = event.target.closest(".btn-supprimer");

  if (button) {
    const id = button.dataset.id;
    supprimerPlante(id);
  }

});


//