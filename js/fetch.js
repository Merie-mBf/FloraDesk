const API_URL = "./data/plants.json";

async function getPlants() {
    try {
        const response = await fetch(API_URL);

        if (!response.ok) {
            throw new Error("Impossible de charger les plantes");
        }

        const plants = await response.json();
        return plants;

    } catch (error) {
        console.error("Erreur dans getPlants :", error.message);
        Swal.fire({
            title: 'Erreur de chargement des plantes',
            text: error.message,
            icon: 'error',
            confirmButtonText: 'OK',
            confirmButtonColor: '#ff0000',
        });
        return null;
    }
}

