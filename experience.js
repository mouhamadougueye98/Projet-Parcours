document.addEventListener("DOMContentLoaded", () => {

    const descriptions = {

        "burgerking.jpg": "Équipier polyvalent chez Burger King (Lorient) : accueil client, prise de commande, gestion des paiements et travail en équipe dans un environnement dynamique.",

        "energie.jpg": "Stage chez Sen Énergie Solaire : installation de panneaux photovoltaïques, maintenance des équipements et optimisation énergétique.",

        "eataly.jpg": "Serveur chez Eataly Paris : service en salle, relation client, gestion des commandes et travail dans un restaurant à forte affluence."
    };

    const zone = document.getElementById("description-text");

    document.addEventListener("click", (e) => {

        const nom = e.target.getAttribute("src");

        if (descriptions[nom]) {
            zone.textContent = descriptions[nom];
        }

    });

});