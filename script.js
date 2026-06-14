const cover = document.getElementById("cover");
const framePlayer = document.getElementById("framePlayer");
const mainVideo = document.getElementById("mainVideo");

const zipSound = new Audio("zip_sound.mp3");

zipSound.loop = true;

const TOTAL_FRAMES = 47; // frames 002 -> 048

let isDragging = false;
let zipFinished = false;
let currentFrame = 0;
let zipPauseTimer = null;

// ======================
// PRELOAD DES FRAMES
// ======================

const frames = [];

for (let i = 2; i <= 48; i++) {

    const img = new Image();

    img.src = `${i}.webp`;

    frames.push(img);
}

// première frame affichée = frame 002
framePlayer.src = frames[0].src;

// ======================
// HITBOX COVER
// ======================

function isOnZipper() {
    return true;
}

// ======================
// MOUSEDOWN
// ======================

document.addEventListener("mousedown", (e) => {

    if (zipFinished) return;

    if (cover.style.display !== "none") {

        if (!isOnZipper(e)) return;

        cover.style.display = "none";
        framePlayer.style.display = "block";
    }

    isDragging = true;

    if (zipPauseTimer) {

        clearTimeout(zipPauseTimer);

        zipPauseTimer = null;
    }
});

// ======================
// MOUSEUP
// ======================

document.addEventListener("mouseup", () => {

    isDragging = false;

    if (zipPauseTimer) {

        clearTimeout(zipPauseTimer);

        zipPauseTimer = null;
    }

    zipSound.pause();
});

// ======================
// MOUSEMOVE
// ======================

document.addEventListener("mousemove", (e) => {

    if (!isDragging) return;
    if (zipFinished) return;

    let progress = e.clientY / window.innerHeight;

    progress = Math.max(0, Math.min(1, progress));

    const frameIndex = Math.floor(
        progress * (TOTAL_FRAMES - 1)
    );

    if (frameIndex !== currentFrame) {

        currentFrame = frameIndex;

        framePlayer.src = frames[currentFrame].src;

        if (zipPauseTimer) {

            clearTimeout(zipPauseTimer);

            zipPauseTimer = null;
        }

        if (zipSound.paused) {

            zipSound.play().catch(() => {});
        }
    }
    else {

        if (!zipPauseTimer) {

            zipPauseTimer = setTimeout(() => {

                zipSound.pause();

                zipPauseTimer = null;

            }, 850);
        }
    }

    // ======================
    // RETOUR AU COVER
    // ======================

    if (progress <= 0.02) {

        isDragging = false;

        zipSound.pause();
        zipSound.currentTime = 0;

        if (zipPauseTimer) {

            clearTimeout(zipPauseTimer);

            zipPauseTimer = null;
        }

        currentFrame = 0;

        framePlayer.src = frames[0].src;

        framePlayer.style.display = "none";

        cover.style.display = "block";

        return;
    }

    // ======================
    // ZIP TERMINÉ
    // ======================

    if (progress >= 0.999) {

        zipFinished = true;

        isDragging = false;

        zipSound.pause();
        zipSound.currentTime = 0;

        if (zipPauseTimer) {

            clearTimeout(zipPauseTimer);

            zipPauseTimer = null;
        }

        framePlayer.style.display = "none";

        mainVideo.style.display = "block";

        mainVideo.currentTime = 0;

        mainVideo.play().catch(() => {});
    }
});

// ======================
// FIN DE LA VIDÉO
// ======================

mainVideo.addEventListener("ended", () => {

    mainVideo.pause();
    mainVideo.currentTime = 0;

    mainVideo.style.display = "none";

    cover.style.display = "block";

    currentFrame = 0;

    framePlayer.src = frames[0].src;

    zipFinished = false;

    if (zipPauseTimer) {

        clearTimeout(zipPauseTimer);

        zipPauseTimer = null;
    }
});