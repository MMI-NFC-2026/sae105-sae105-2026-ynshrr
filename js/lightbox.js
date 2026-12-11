const lightbox = document.querySelector("#lightbox");
const images = Array.from(
  document.querySelectorAll(".fiche-producteur img[data-full-img]"),
);
const imageAgrandie = lightbox?.querySelector(".lightbox__figure img");
const legendeAgrandie = lightbox?.querySelector(".lightbox__legende");
const boutonFermer = lightbox?.querySelector("button");
const boutonPrecedent = lightbox?.querySelector(".lightbox__precedent");
const boutonSuivant = lightbox?.querySelector(".lightbox__suivant");

if (
  !(lightbox instanceof HTMLDialogElement) ||
  !(imageAgrandie instanceof HTMLImageElement) ||
  !(legendeAgrandie instanceof HTMLElement) ||
  !(boutonFermer instanceof HTMLButtonElement) ||
  !(boutonPrecedent instanceof HTMLButtonElement) ||
  !(boutonSuivant instanceof HTMLButtonElement) ||
  images.length === 0
) {
  throw new Error("Les éléments de la fenêtre d’agrandissement sont introuvables.");
}

let indexImage = 0;

function afficherImage(index) {
  const image = images[index];
  imageAgrandie.src = image.dataset.fullImg || image.src;
  imageAgrandie.alt = image.alt;

  const legende = image.closest("figure")?.querySelector("figcaption")
    ?.textContent?.trim();
  legendeAgrandie.textContent = legende || "";
  legendeAgrandie.hidden = !legende;
}

function changerImage(direction) {
  indexImage = (indexImage + direction + images.length) % images.length;
  afficherImage(indexImage);
}

document.addEventListener("click", (event) => {
  if (!(event.target instanceof HTMLImageElement)) {
    return;
  }

  const imageCliquee = images.indexOf(event.target);
  if (imageCliquee === -1) {
    return;
  }

  indexImage = imageCliquee;
  afficherImage(indexImage);
  lightbox.showModal();
});

boutonFermer.addEventListener("click", () => {
  lightbox.close();
});

boutonPrecedent.addEventListener("click", () => changerImage(-1));
boutonSuivant.addEventListener("click", () => changerImage(1));

lightbox.addEventListener("keydown", (event) => {
  if (event.key === "ArrowLeft") {
    event.preventDefault();
    changerImage(-1);
  } else if (event.key === "ArrowRight") {
    event.preventDefault();
    changerImage(1);
  }
});

lightbox.addEventListener("click", (event) => {
  if (event.target === lightbox) {
    lightbox.close();
  }
});
