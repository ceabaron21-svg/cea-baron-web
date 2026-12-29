document.addEventListener("DOMContentLoaded", () => {
    const video = document.getElementById("hero-bg-video");
    const datos = document.getElementById("hero-videos-data");

    if (!video || !datos) return;

    let playlist = [];

    try {
        playlist = JSON.parse(datos.textContent);
    } catch (error) {
        console.error("Error al cargar los vídeos:", error);
        return;
    }

    if (!Array.isArray(playlist) || playlist.length === 0) {
        return;
    }

    const saveData = Boolean(
        navigator.connection && navigator.connection.saveData
    );
    const reducedMotion = Boolean(
        window.matchMedia &&
        window.matchMedia("(prefers-reduced-motion: reduce)").matches
    );

    if (saveData || reducedMotion) {
        video.preload = "none";
        video.removeAttribute("src");
        return;
    }

    let index = 0;
    let inViewport = true;
    let isInitialized = false;

    video.muted = true;
    video.defaultMuted = true;
    video.playsInline = true;
    video.preload = "none";

    function canPlay() {
        return inViewport && !document.hidden;
    }

    function reproducirVideo() {
        if (!canPlay()) return;

        const playPromise = video.play();
        if (playPromise && typeof playPromise.catch === "function") {
            playPromise.catch(() => {});
        }
    }

    function cargarVideo(indice, autoPlay = true) {
        index = ((indice % playlist.length) + playlist.length) % playlist.length;
        const nextSrc = playlist[index];

        if (!nextSrc) return;

        // Evita re-descargar si ya está cargado el mismo recurso
        if (video.getAttribute("src") !== nextSrc) {
            video.setAttribute("src", nextSrc);
            video.load();
        }

        if (autoPlay && canPlay()) {
            reproducirVideo();
        }
    }

    video.addEventListener("ended", () => {
        if (playlist.length === 1) {
            video.currentTime = 0;
            reproducirVideo();
            return;
        }
        cargarVideo(index + 1, true);
    });

    if ("IntersectionObserver" in window) {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    inViewport = entry.isIntersecting;

                    if (inViewport) {
                        if (!isInitialized) {
                            isInitialized = true;
                            cargarVideo(0, true);
                        } else {
                            reproducirVideo();
                        }
                    } else if (!video.paused) {
                        video.pause();
                    }
                });
            },
            {
                rootMargin: "100px 0px",
                threshold: 0.25
            }
        );

        observer.observe(video);
    } else {
        isInitialized = true;
        cargarVideo(0, true);
    }

    document.addEventListener("visibilitychange", () => {
        if (document.hidden) {
            if (!video.paused) {
                video.pause();
            }
        } else if (inViewport) {
            if (!isInitialized) {
                isInitialized = true;
                cargarVideo(0, true);
            } else {
                reproducirVideo();
            }
        }
    });
});
