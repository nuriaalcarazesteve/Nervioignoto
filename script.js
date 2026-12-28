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

    document.querySelectorAll(".menu-link").forEach(function (item) {
        item.addEventListener("click", function () {
            if (audio) {
                audio.pause();
            }
            window.location.href = item.dataset.href;
        });
    });
});

