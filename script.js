const button = document.getElementById("welcomeBtn");
const message = document.getElementById("message");

button.addEventListener("click", function() {
    message.textContent = "Thank you for visiting my website! Have a wonderful day.";
});