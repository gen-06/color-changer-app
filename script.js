function getRandomColor() {
    let letters = "0123456789ABCDEF";
    let color = "#";
    for (let i = 0; i < 6; i++) {
        color += letters[Math.floor(Math.random() * 16)];
    }
    return color;
}

// selecting elements
const changeColorBtn = document.getElementById("changeColorBtn");
const colorCode = document.getElementById("colorCode");


// Event listener for button click
changeColorBtn.addEventListener("click", () => {
    const newColor = getRandomColor();
    document.body.style.backgroundColor = newColor;
    colorCode.textContent = newColor;
});