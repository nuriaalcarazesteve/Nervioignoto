document.addEventListener("DOMContentLoaded", function () {
    const audio = document.getElementById("background-music");
    const musicButton = document.getElementById("music-button");

    if (audio && musicButton) {
        function startMusic() {
            audio.play().then(function () {
                musicButton.hidden = true;
            }).catch(function () {
                // Los navegadores suelen bloquear el audio automático hasta una interacción.
                musicButton.hidden = false;
            });
        }

        function stopMusic() {
            audio.pause();
        }

        startMusic();
        musicButton.addEventListener("click", startMusic);
        window.addEventListener("pagehide", stopMusic);
    }

    const mobileHomeLayout = window.matchMedia("(max-width: 768px), (max-width: 900px) and (max-height: 600px) and (orientation: landscape)");
    const portraitViewport = window.matchMedia("(orientation: portrait)");
    const homeMenuItems = [
        { id: "tangram-model", desktop: "5 1.3 -5", portrait: "0 4 -5", landscape: "5 1.3 -5", desktopScale: "20 20 20", mobileScale: "14 14 14" },
        { id: "concreto-model", desktop: "-5 1.3 -5", portrait: "0 -1.4 -5", landscape: "-5 1.3 -5", desktopScale: "20 20 20", mobileScale: "14 14 14" },
        { id: "logo3d-model", desktop: "0 1.3 -5", portrait: "0 1.3 -5", landscape: "0 1.3 -5", desktopScale: "15 15 15", mobileScale: "11 11 11" }
    ];

    function updateHomeMenuLayout() {
        const isPortrait = window.matchMedia("(orientation: portrait)").matches;
        homeMenuItems.forEach(function (item) {
            const entity = document.getElementById(item.id);
            if (!entity) {
                return;
            }

            const position = mobileHomeLayout.matches
                ? (isPortrait ? item.portrait : item.landscape)
                : item.desktop;
            entity.setAttribute("position", position);
            entity.setAttribute("scale", mobileHomeLayout.matches ? item.mobileScale : item.desktopScale);
        });
    }

    updateHomeMenuLayout();
    mobileHomeLayout.addEventListener("change", updateHomeMenuLayout);
    portraitViewport.addEventListener("change", updateHomeMenuLayout);

    const homeScene = document.querySelector("a-scene");
    if (homeScene && !homeScene.hasLoaded) {
        homeScene.addEventListener("loaded", updateHomeMenuLayout, { once: true });
    }

    document.querySelectorAll(".menu-link").forEach(function (item) {
        item.addEventListener("click", function () {
            if (audio) {
                audio.pause();
            }
            window.location.href = item.dataset.href;
        });
    });
});

