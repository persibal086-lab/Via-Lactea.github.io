(() => {
    if (window.self !== window.top) return;

    const backgroundMusic = document.getElementById("background-music");
    if (!backgroundMusic) return;

    const introDuration = 30;
    const positionKey = "via-lactea-music-position";
    let waitingForInteraction = false;
    let initialPositionSet = false;
    let lastSavedTime = 0;

    function savePosition() {
        const currentTime = backgroundMusic.currentTime;
        if (Number.isFinite(currentTime) && currentTime >= introDuration) {
            sessionStorage.setItem(positionKey, String(currentTime));
            lastSavedTime = currentTime;
        }
    }

    function startMusic() {
        if (backgroundMusic.readyState < 1) return;
        if (!Number.isFinite(backgroundMusic.duration) || backgroundMusic.duration <= introDuration) {
            console.error("La pista no se pudo iniciar desde el segundo 30; comprueba el archivo de audio.");
            return;
        }

        if (!initialPositionSet) {
            const savedTime = Number(sessionStorage.getItem(positionKey));
            backgroundMusic.currentTime = Number.isFinite(savedTime) &&
                savedTime >= introDuration &&
                savedTime < backgroundMusic.duration
                ? savedTime
                : introDuration;
            initialPositionSet = true;
            lastSavedTime = backgroundMusic.currentTime;
        }

        backgroundMusic.play().catch((error) => {
            if (!waitingForInteraction) {
                console.warn("El navegador bloqueó la reproducción automática; se reintentará al interactuar.", error);
                waitingForInteraction = true;
                document.addEventListener("pointerdown", startMusic, { once: true });
                document.addEventListener("keydown", startMusic, { once: true });
            }
        });
    }

    backgroundMusic.addEventListener("timeupdate", () => {
        if (Math.abs(backgroundMusic.currentTime - lastSavedTime) >= 1) {
            savePosition();
        }
    });
    backgroundMusic.addEventListener("loadedmetadata", startMusic, { once: true });
    backgroundMusic.addEventListener("ended", () => {
        backgroundMusic.currentTime = introDuration;
        savePosition();
        startMusic();
    });
    backgroundMusic.addEventListener("error", () => {
        console.error("No se pudo cargar la música de fondo:", backgroundMusic.error);
    });
    window.addEventListener("pagehide", savePosition);

    backgroundMusic.load();
    if (backgroundMusic.readyState >= 1) startMusic();
})();
