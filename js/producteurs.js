const section = document.querySelector("[data-producteurs]");
const liste = document.querySelector("[data-producteurs-liste]");
const precedent = document.querySelector("[data-producteur-precedent]");
const suivant = document.querySelector("[data-producteur-suivant]");
const tout = document.querySelector("[data-producteur-tout]");
const annonce = document.querySelector("[data-producteur-annonce]");

if (
  !(section instanceof HTMLElement) ||
  !(liste instanceof HTMLUListElement) ||
  !(precedent instanceof HTMLButtonElement) ||
  !(suivant instanceof HTMLButtonElement) ||
  !(tout instanceof HTMLButtonElement) ||
  !(annonce instanceof HTMLElement)
) {
  throw new Error("Les éléments du carrousel des producteurs sont introuvables.");
}

const producteurs = Array.from(liste.children);
const libelleTout = tout.querySelector("span");

if (producteurs.length === 0 || !(libelleTout instanceof HTMLSpanElement)) {
  throw new Error("Le carrousel des producteurs ne contient aucune fiche exploitable.");
}

let indexActif = 0;

function afficherProducteur(index, annoncer = false) {
  indexActif = (index + producteurs.length) % producteurs.length;
  producteurs.forEach((producteur, indexProducteur) => {
    producteur.hidden = indexProducteur !== indexActif;
  });

  if (annoncer) {
    const nom = producteurs[indexActif].querySelector("h2")?.textContent?.trim();
    if (!nom) {
      throw new Error("Le nom du producteur affiché est introuvable.");
    }
    annonce.textContent = `Producteur ${indexActif + 1} sur ${producteurs.length} : ${nom}`;
  }
}

afficherProducteur(indexActif);
section.classList.add("is-ready");

precedent.addEventListener("click", () => {
  afficherProducteur(indexActif - 1, true);
});

suivant.addEventListener("click", () => {
  afficherProducteur(indexActif + 1, true);
});

tout.addEventListener("click", () => {
  const afficherTous = !section.classList.contains("is-expanded");
  section.classList.toggle("is-expanded", afficherTous);
  liste.classList.toggle("is-expanded", afficherTous);
  tout.setAttribute("aria-expanded", String(afficherTous));
  libelleTout.textContent = afficherTous
    ? "Masquer les producteurs"
    : "Voir tous les producteurs";

  if (afficherTous) {
    producteurs.forEach((producteur) => {
      producteur.hidden = false;
    });
    annonce.textContent = "Les six producteurs sont affichés.";
  } else {
    afficherProducteur(indexActif);
    annonce.textContent = "Retour au carrousel des producteurs.";
  }
});
