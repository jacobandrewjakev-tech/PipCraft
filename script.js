const browseButton = document.getElementById("browseButton");
const imageInput = document.getElementById("imageInput");
const originalImage = document.getElementById("originalImage");

browseButton.addEventListener("click", () => {
    imageInput.click();
});

imageInput.addEventListener("change", (event) => {
    const file = event.target.files[0];

    if (!file) return;

    const reader = new FileReader();

    reader.onload = (e) => {
        originalImage.src = e.target.result;
        originalImage.style.display = "block";
    };

    reader.readAsDataURL(file);
});