# FloraDesk – Gestion de Pépinière & Météo Agricole

## Présentation

FloraDesk est une application web réalisée dans le cadre de ma formation à YouCode – UM6P.
Ce projet a pour objectif de faciliter la gestion d'une pépinière. Il permet de consulter les plantes disponibles, gérer les stocks et suivre les conditions météorologiques d'une ville pour adapter l'entretien des plantes.

## Fonctionnalités

### Gestion des plantes
- Afficher la liste des plantes à partir d'un fichier JSON.
- Ajouter une nouvelle plante.
- Modifier les informations d'une plante.
- Supprimer une plante après confirmation.
- Afficher une alerte lorsque le stock est inférieur ou égal à 5.

### Tableau de bord
- Afficher le nombre total de plantes référencées.
- Calculer la quantité totale en stock.
- Calculer la valeur totale de l'inventaire.

### Recherche et organisation
- Rechercher une plante par son nom.
- Filtrer les plantes selon leur catégorie.
- Trier les plantes par nom, prix ou quantité.

### Météo
- Rechercher une ville pour consulter sa météo.
- Afficher la température, le vent et les précipitations.
- Afficher une icône selon les conditions météorologiques.
- Proposer des conseils d'entretien adaptés à la météo.

### Sauvegarde
- Utiliser LocalStorage pour conserver les modifications de l'inventaire après actualisation de la page.

## Technologies utilisées

- HTML5
- CSS3
- JavaScript 
- Fetch API
- JSON
- LocalStorage
- Open-Meteo API
- Git et GitHub

## Organisation des fichiers

FloraDesk/
│
├── assets/
│   └── image.png
│
├── css/
│   └── style.css
│
├── data/
│   └── plants.json
│
├── js/
│   ├── crud.js
│   ├── fetch.js
│   ├── filters.js
│   ├── localStorage.js
│   ├── main.js
│   ├── meteo.js
│   └── validation.js
│
├── index.html
└── README.md

## Installation

Pour exécuter le projet sur votre ordinateur :

1. Cloner le dépôt GitHub :

git clone https://github.com/Merie-mBf/FloraDesk.git

2. Ouvrir le dossier du projet avec Visual Studio Code.

3. Lancer le fichier `index.html` avec Live Server.

## API météo

Pour récupérer les informations météorologiques, le projet utilise Open-Meteo, une API publique qui ne nécessite pas de clé API.

Documentation : https://open-meteo.com/

## Auteur

**Meriem Bouffi**

Projet réalisé individuellement dans le cadre de ma formation à YouCode – UM6P.

## GitHub

https://github.com/Merie-mBf/FloraDesk