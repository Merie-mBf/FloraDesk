const inputVille = document.querySelector("#inputVille");
const listVilles = document.querySelector("#listVilles");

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

