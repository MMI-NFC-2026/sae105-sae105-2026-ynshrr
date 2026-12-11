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
let animationDefilement = 0;

function annoncerProducteur(index) {
  const nom = producteurs[index].querySelector("h2")?.textContent?.trim();
  if (!nom) {
    throw new Error("Le nom du producteur affiché est introuvable.");
  }
  annonce.textContent = `Producteur ${index + 1} sur ${producteurs.length} : ${nom}`;
}

function defilerVers(index, annoncer = false) {
  const indexPrecedent = indexActif;
  indexActif = (index + producteurs.length) % producteurs.length;
  const espacement = Number.parseFloat(getComputedStyle(liste).columnGap) || 0;
  const largeurPas = liste.clientWidth + espacement;
  const position = indexActif * largeurPas;
  const boucle = Math.abs(indexActif - indexPrecedent) > 1;

  if (boucle) {
    const comportementInline = liste.style.scrollBehavior;
    liste.style.scrollBehavior = "auto";
    liste.scrollLeft = position;
    liste.style.scrollBehavior = comportementInline;
  } else {
    const comportement = window.matchMedia("(prefers-reduced-motion: reduce)").matches
      ? "auto"
      : "smooth";
    liste.scrollTo({ left: position, behavior: comportement });
  }

  if (annoncer) {
    annoncerProducteur(indexActif);
  }
}

section.classList.add("is-ready");

liste.addEventListener("scroll", () => {
  cancelAnimationFrame(animationDefilement);
  animationDefilement = requestAnimationFrame(() => {
    const espacement = Number.parseFloat(getComputedStyle(liste).columnGap) || 0;
    const largeurPas = liste.clientWidth + espacement;
    const index = Math.round(liste.scrollLeft / largeurPas);

    if (index >= 0 && index < producteurs.length && index !== indexActif) {
      indexActif = index;
      annoncerProducteur(indexActif);
    }
  });
}, { passive: true });

precedent.addEventListener("click", () => {
  defilerVers(indexActif - 1, true);
});

suivant.addEventListener("click", () => {
  defilerVers(indexActif + 1, true);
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
    annonce.textContent = "Les six producteurs sont affichés.";
  } else {
    annonce.textContent = "Retour au carrousel des producteurs.";
    requestAnimationFrame(() => {
      defilerVers(indexActif);
    });
  }
});
