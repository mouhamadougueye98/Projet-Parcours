function changerFormation(choix) {

    var image = document.getElementById("imageFormation");
    var titre = document.getElementById("titreFormation");
    var texte = document.getElementById("texteFormation");

    if (choix == 1) {
        image.src = "ensibs.jpg";
        titre.innerHTML = "ENSIBS (2025-2028)";
        texte.innerHTML = "Formation en Génie Industriel 4.0 : optimisation, simulation, gestion de projet.";
    }

    else if (choix == 2) {
        image.src = "prepa.jpg";
        titre.innerHTML = "Classe Préparatoire PT (2022-2025)";
        texte.innerHTML = "Formation scientifique intensive en physique, mathématiques et sciences de l'ingénieur.";
    }

    else {
        image.src = "bac.jpg";
        titre.innerHTML = "Baccalauréat Scientifique (2021-2022)";
        texte.innerHTML = "Diplôme obtenu avec mention, base solide en mathématiques et physique.";
    }
}
