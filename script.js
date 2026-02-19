// SECRET WORDS
const words = ["ohm", "nanon", "krist", "joong", "fourth", "dunk", "bright", "win", "pond", "lego", "mark"];

// Variables
let secretWord;
let attempts;
const maxAttempts = 7;


const guessInput = document.getElementById("guessInput");
const guessBtn = document.getElementById("guessBtn");
const restartBtn = document.getElementById("restartBtn");
const message = document.getElementById("message");
const attemptsDisplay = document.getElementById("attempts");
const hint = document.getElementById("hint");


function startGame() {
    //random selection//

    secretWord = words[Math.floor(Math.random() * words.length)];
    
    console.log("Secret word:", secretWord); // Display in console for testing
    
    attempts = maxAttempts;
    message.textContent = "";
    attemptsDisplay.textContent = "Attempts left: " + attempts;
    guessInput.value = "";
    document.body.style.backgroundColor = "#f39df3";

    // Hint//
    hint.textContent = " The HINT word starts with '" + secretWord.charAt(0).toUpperCase() + "'";
}


function checkGuess() {
    
    let userGuess = guessInput.value.trim().toLowerCase();

    
    if (userGuess === "") {
        attempts--;
        message.textContent = "Empty guess! That counts as an attempt.";
        attemptsDisplay.textContent = "Attempts left: " + attempts;
    }


    // guess correct
    else if (userGuess === secretWord) {
        message.textContent = " Congratulations! You guessed the secret word! 🎉🎉";
        message.className="win";
        document.body.style.backgroundColor = "#fff45c"; // yellow
        attemptsDisplay.textContent = "";
        return;
    }
    
    // Incorrect guess
    else {
        attempts--;
        if (attempts > 0) {
            message.textContent = "Incorrect guess. You have " + attempts + " attempts left. Try again!";
            attemptsDisplay.textContent = "Attempts left: " + attempts;
        } else {
            message.textContent = "Game over! The secret word was '" + secretWord + "'. 😔 "  ;
            document.body.style.backgroundColor = "#f44336"; // Red
            attemptsDisplay.textContent = "";
        }
    }
}

//
guessBtn.addEventListener("click", checkGuess);

// Allow Enter key submission
guessInput.addEventListener("keypress", function(event) {
    if (event.key === "Enter") {
        checkGuess();
    }
});

// Restart Button
restartBtn.addEventListener("click", startGame);

// Start the game when page loads
startGame();

