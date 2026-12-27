const button = document.getElementById("showMessage");
const message = document.getElementById("message");

button.addEventListener("click", function () {
    message.textContent = "Welcome to my DevOps assignment!";
});

const resetButton = document.getElementById("resetMessage");

resetButton.addEventListener("click", function () {
    message.textContent = "";
});