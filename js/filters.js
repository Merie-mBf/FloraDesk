const search = document.querySelector("#search");
const filter = document.querySelector("#filter");
const trier = document.querySelector("#trier");
const plantsGrid = document.querySelector(".plants-grid");

function rechercheFilterTrier() {

    const Plants = readPlant();

    const searchValue = search.value.toLowerCase().trim();
    const filterValue = filter.value;
    const sortValue = trier.value;


    let results = Plants.filter(plant =>
        (
            plant.name.toLowerCase().includes(searchValue) ||
            plant.scientificName.toLowerCase().includes(searchValue)
        ) &&
        (filterValue === "all" || plant.category === filterValue)
    );

    switch (sortValue) {

        case "nom-AZ":
            results.sort((a, b) => {
                if (a.name > b.name) {
                    return 1;
                } else {
                    return -1;
                }
            });
            break;

        case "nom-ZA":
            results.sort((a, b) => {
                if (a.name < b.name) {
                    return 1;
                } else {
                    return -1;
                }
            });
            break;

        case "prix-croissant":
            results.sort((a, b) => a.price - b.price);
            break;

        case "prix-decroissant":
            results.sort((a, b) => b.price - a.price);
            break;

        case "stock-croissant":
            results.sort((a, b) => a.quantity - b.quantity);
            break;

        case "stock-decroissant":
            results.sort((a, b) => b.quantity - a.quantity);
            break;

        default:
            break;
    }

    if (Plants.length === 0) {
        plantsGrid.innerHTML = `
        <div class="mesg-errur">
            <h3>Inventaire vide</h3>
            <p>Aucune plante n'est disponible pour le moment.</p>
        </div>
    `;
    }
    else if (results.length === 0) {
        plantsGrid.innerHTML = `
        <div class="mesg-errur">
            <h3>Aucune plante trouvée</h3>
            <p>Aucun résultat ne correspond à votre recherche. Essayez un autre nom ou une autre catégorie.</p>
        </div>
    `;
    }
    else {
        affichePlantes(results);
    }

    console.log(results);
}

search.addEventListener("input", rechercheFilterTrier);
filter.addEventListener("change", rechercheFilterTrier);
trier.addEventListener("change", rechercheFilterTrier);
