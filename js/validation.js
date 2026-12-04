const regexNom = /^[a-zA-ZÀ-ÿ\s-]+$/;
const regexQuantite = /^\d+$/;
const regexPrix = /^\d+(\.\d{1,2})?$/;
const regexImage = /^https?:\/\/.+/;


function validerForm(nomC, nomS, quantite, prix, categorie, exposition, irrigation, image) {

    document.querySelectorAll(".error").forEach(function (msg) {
        msg.textContent = "";
    });

    let valide = true;

    if (!regexNom.test(nomC)) {
        document.querySelector("#errorNomC").textContent = "Le nom commun doit contenir uniquement des lettres.";
        valide = false;
    }

    if (!regexNom.test(nomS)) {
        document.querySelector("#errorNomS").textContent = "Le nom scientifique doit contenir uniquement des lettres.";
        valide = false;
    }

    if (!regexQuantite.test(quantite)) {
        document.querySelector("#errorQuantite").textContent = "La quantité doit être un nombre entier positif.";
        valide = false;
    }

    if (!regexPrix.test(prix)) {
        document.querySelector("#errorPrix").textContent = "Le prix doit être un nombre positif.";
        valide = false;
    }

    if (categorie === "") {
        document.querySelector("#errorCategorie").textContent = "Veuillez sélectionner une catégorie.";
        valide = false;
    }

    if (exposition === "") {
        document.querySelector("#errorExposition").textContent = "Veuillez sélectionner une exposition.";
        valide = false;
    }

    if (irrigation === "") {
        document.querySelector("#errorIrrigation").textContent = "Veuillez sélectionner une irrigation.";
        valide = false;
    }

    if (!regexImage.test(image)) {
        document.querySelector("#errorImage").textContent = "Veuillez saisir une URL valide.";
        valide = false;
    }
    return valide;
}

function effacerErreurs() {
    document.querySelectorAll(".error").forEach(msg => {
        msg.textContent = "";
    });

    document.querySelectorAll("input, select").forEach(champ => {
        champ.classList.remove("invalid", "valid");
    });
}