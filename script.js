let sceneNumber = 1;

const image = document.getElementById("forestImage");
const caption = document.getElementById("caption");
const button = document.getElementById("nextButton");
const endMessage = document.getElementById("endMessage");

function advanceScene() {

    if (sceneNumber === 1) {
        image.src = "images/forest2.jpg";
        caption.textContent = "You continue along the path as the forest grows denser. The light dims, and the sounds of the outside world begin to fade.";
        sceneNumber++;

    } else if (sceneNumber === 2) {
        image.src = "images/forest3.jpg";
        caption.textContent = "Deep within the forest, the path narrows and curves. Everything is still, as if the woods are quietly watching.";
        sceneNumber++;

    } else if (sceneNumber === 3) {
        endMessage.classList.remove("hidden");
        button.disabled = true;
    }
}

button.addEventListener("click", advanceScene);