const videoAmap = document.querySelector("#video-amap");
const boutonVideo = document.querySelector("[data-video-toggle]");
const erreurVideo = document.querySelector("[data-video-erreur]");

if (
  !(videoAmap instanceof HTMLVideoElement) ||
  !(boutonVideo instanceof HTMLButtonElement) ||
  !(erreurVideo instanceof HTMLElement)
) {
  throw new Error("Les éléments du lecteur vidéo de l’AMAP sont introuvables.");
}

function actualiserBoutonVideo() {
  const enLecture = !videoAmap.paused && !videoAmap.ended;
  boutonVideo.classList.toggle("is-playing", enLecture);
  boutonVideo.setAttribute(
    "aria-label",
    enLecture ? "Mettre la vidéo en pause" : "Lire la vidéo"
  );
}

function signalerErreurVideo() {
  videoAmap.pause();
  actualiserBoutonVideo();
  erreurVideo.textContent = "La vidéo n’a pas pu être lue.";
}

boutonVideo.addEventListener("click", () => {
  if (videoAmap.paused || videoAmap.ended) {
    erreurVideo.textContent = "";
    videoAmap.play().catch(signalerErreurVideo);
  } else {
    videoAmap.pause();
  }
});

videoAmap.addEventListener("play", actualiserBoutonVideo);
videoAmap.addEventListener("pause", actualiserBoutonVideo);
videoAmap.addEventListener("ended", actualiserBoutonVideo);
videoAmap.addEventListener("error", signalerErreurVideo);
