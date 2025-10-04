document.addEventListener('DOMContentLoaded', function () {
    console.log("hi")
    const button = document.querySelector('.play');
    const audio = document.querySelector('#audio');
    const iconButton = document.querySelector('.play i');
    button.appendChild = '<i class="fas fa-volume-mute"></i>'
    let muted = false;
    // <i class="fas fa-volume-up"></i>
    //<i class="fas fa-volume-mute"></i>

    button.addEventListener('click', function () {
        muted = !muted;
        if (muted) {
            audio.pause();
            iconButton.classList.remove("fa-volume-up");
            iconButton.classList.add("fa-volume-mute");
        } else {
            audio.play();
            iconButton.classList.remove("fa-volume-mute");
            iconButton.classList.add("fa-volume-up");
        }
    })
})