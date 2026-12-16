let secretNumber;
let attempts = 0;
let maxTries = 10;
let minNumber = 1;
let maxNumber = 50;
let gameOver = false;

const form = document.getElementById("guessForm");
const guessInput = document.getElementById("guess");
const message = document.getElementById("message");
const attemptsText = document.getElementById("attempts");
const guessesList = document.getElementById("guesses");
const levelSelect = document.getElementById("level");
const rangeText = document.getElementById("range");
const restartButton = document.getElementById("restart");

let gameLevels;

// Generate random number
function generateNumber() {
    secretNumber = Math.floor(
        Math.random() * (maxNumber - minNumber + 1)
    ) + minNumber;

    console.log("Secret number:", secretNumber);
}

// Start game
function startGame() {

    const settings = gameLevels[levelSelect.value];

    minNumber = settings.min;
    maxNumber = settings.max;
    maxTries = settings.tries;

    attempts = 0;
    gameOver = false;

    generateNumber();

    rangeText.textContent =
        "Guess between " + minNumber + " and " + maxNumber;

    message.textContent = "Start guessing!";
    message.className = "";

    attemptsText.textContent = "Attempts: 0";

    guessesList.innerHTML = "";

    guessInput.value = "";
    guessInput.disabled = false;
}

// Load JSON file
async function loadLevels() {

    try {
        const response = await fetch("levels.json");

        if (!response.ok) {
            throw new Error("JSON file not found");
        }

        gameLevels = await response.json();

        startGame();

    } catch (error) {
        message.textContent = "Unable to load levels.json";
        console.error(error);
    }
}

// Check guess
form.addEventListener("submit", function(event) {

    event.preventDefault();

    if (gameOver || !gameLevels || secretNumber === undefined) {
        return;
    }

    const guess = Number(guessInput.value);

    if (
        guessInput.value.trim() === "" ||
        !Number.isInteger(guess) ||
        guess < minNumber ||
        guess > maxNumber
    ) {
        message.textContent = "Enter a valid number!";
        message.className = "high";
        return;
    }

    attempts++;

    const item = document.createElement("li");
    item.textContent = guess;
    guessesList.appendChild(item);

    attemptsText.textContent =
        "Attempts: " + attempts + " / " + maxTries;

    if (guess === secretNumber) {

        message.textContent = "Congratulations! Correct Guess!";
        message.className = "correct";

        gameOver = true;
        guessInput.disabled = true;

    } else if (attempts >= maxTries) {

        message.textContent =
            "Game Over! Secret number was " + secretNumber;

        message.className = "high";
        gameOver = true;
        guessInput.disabled = true;

    } else if (guess < secretNumber) {

        message.textContent = "Too Low! Try Higher.";
        message.className = "low";

    } else {

        message.textContent = "Too High! Try Lower.";
        message.className = "high";
    }

    guessInput.value = "";
});

// Change difficulty
levelSelect.addEventListener("change", function() {

    if (gameLevels) {
        startGame();
    }

});

// Restart game
restartButton.addEventListener("click", function() {

    if (gameLevels) {
        startGame();
    }

});

// Start application
loadLevels();