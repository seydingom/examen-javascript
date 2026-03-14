// Tableau des tâches
let taches = [];

// Sélections DOM
const form = document.getElementById("form-tache");
const input = document.getElementById("input-tache");
const messageErreur = document.getElementById("message-erreur");
const liste = document.getElementById("liste-taches");
const compteur = document.getElementById("compteur");
const filtres = document.querySelectorAll("#filtres button");

let filtreActif = "toutes";

// Ajouter une tâche
form.addEventListener("submit", function(e) {
  e.preventDefault();
  const texte = input.value.trim();

  if (texte === "") {
    messageErreur.textContent = "Veuillez entrer une tâche.";
    return;
  }

  taches.push({ texte: texte, terminee: false });
  input.value = "";
  messageErreur.textContent = "";
  afficherTaches();
});

// Afficher les tâches
function afficherTaches() {
  liste.innerHTML = "";

  let tachesAffichees = taches;
  if (filtreActif === "encours") {
    tachesAffichees = taches.filter(t => !t.terminee);
  } else if (filtreActif === "terminees") {
    tachesAffichees = taches.filter(t => t.terminee);
  }

  tachesAffichees.forEach((tache, index) => {
    const li = document.createElement("li");

    const span = document.createElement("span");
    span.textContent = tache.texte;
    if (tache.terminee) {
      span.classList.add("tache-terminee");
    }

    const btnTerminer = document.createElement("button");
    btnTerminer.textContent = "Terminé";
    btnTerminer.addEventListener("click", () => {
      tache.terminee = !tache.terminee;
      afficherTaches();
    });

    const btnSupprimer = document.createElement("button");
    btnSupprimer.textContent = "Supprimer";
    btnSupprimer.addEventListener("click", () => {
      taches.splice(index, 1);
      afficherTaches();
    });

    li.appendChild(span);
    li.appendChild(btnTerminer);
    li.appendChild(btnSupprimer);
    liste.appendChild(li);
  });

  mettreAJourCompteur();
}

// Mettre à jour le compteur
function mettreAJourCompteur() {
  const enCours = taches.filter(t => !t.terminee).length;
  compteur.textContent = `${enCours} tâche(s) en cours`;
}

// Gestion des filtres
filtres.forEach(btn => {
  btn.addEventListener("click", () => {
    filtres.forEach(b => b.classList.remove("actif"));
    btn.classList.add("actif");
    filtreActif = btn.dataset.filtre;
    afficherTaches();
  });
});
