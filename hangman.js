// ============================
// Generate Letters
// ============================
const letters = "abcdefghijklmnopqrstuvwxyz";

// Convert string to array
let lettersArray = Array.from(letters);

// Select the letters container
let lettersContainer = document.querySelector(".letters");

// Create letters and append them to the container
lettersArray.forEach(letter => {
  let span = document.createElement("span");
  let theLetter = document.createTextNode(letter);
  span.appendChild(theLetter);
  span.className = 'letter-box';
  lettersContainer.appendChild(span);
});

// ============================
// Words and Categories
// ============================
const words = {
  animals: ["cat", "dog", "lion", "tiger", "bear", "giraffe", "horse", "wolf"],
  movies: ["Titanic", "Avatar", "Joker", "Frozen", "Gladiator", "Moana"],
  celebrities: ["Elon Musk", "Taylor Swift", "Cristiano Ronaldo", "Albert Einstein", "Tom Cruise", "Oprah Winfrey"],
  countries: ["Egypt", "Spain", "Italy", "India", "Japan", "Brazil"]
};

// ============================
// Select Random Category & Word
// ============================
let allKeys = Object.keys(words);
let randomPropNumber = Math.floor(Math.random() * allKeys.length);
let randomPropName = allKeys[randomPropNumber];
let randomPropValue = words[randomPropName];
let randomValueNumber = Math.floor(Math.random() * randomPropValue.length);
let randomValueValue = randomPropValue[randomValueNumber];

// Set category name in UI
document.querySelector(".game-info .category span").innerHTML = randomPropName;

// ============================
// Prepare Word Guess Area
// ============================
let lettersGuessContainer = document.querySelector(".letters-guess");
let lettersAndSpace = Array.from(randomValueValue);

lettersAndSpace.forEach(letter => {
  let emptySpan = document.createElement("span");
  if (letter === ' ') {
    emptySpan.className = 'with-space';
  }
  lettersGuessContainer.appendChild(emptySpan);
});

// Select guess spans
let guessSpans = document.querySelectorAll(".letters-guess span");

// ============================
// Game Logic
// ============================
let wrongAttempts = 0;
let theDraw = document.querySelector(".hangman-draw");

// Handle letter clicking
document.addEventListener("click", (e) => {
  let theStatus = false;

  if (e.target.className === "letter-box") {
    e.target.classList.add("clicked");

    let theClickedLetter = e.target.innerHTML.toLowerCase();
    let theChosenWord = Array.from(randomValueValue.toLowerCase());

    theChosenWord.forEach((wordLetter, wordIndex) => {
      if (theClickedLetter === wordLetter) {
        theStatus = true;
        guessSpans.forEach((span, spanIndex) => {
          if (wordIndex === spanIndex) {
            span.innerHTML = wordLetter;
          }
        });
      }
    });

    // If the letter is wrong
    if (theStatus !== true) {
      wrongAttempts++;
      theDraw.classList.add(`wrong-${wrongAttempts}`);
      document.getElementById("fail").play();

      // If the player reaches max wrong attempts
      if (wrongAttempts === 8) {
        endGame();
        lettersContainer.classList.add("finished");
      }
    } else {
      document.getElementById("success").play();
    }

    // Check if player has won
    checkWin();
  }
});

// ============================
// Check Win Function
// ============================
function checkWin() {
  let allSpansFilled = true;

  guessSpans.forEach((span) => {
    if (span.innerHTML === "" && !span.classList.contains("with-space")) {
      allSpansFilled = false;
    }
  });

  if (allSpansFilled) {
    winGame();
    lettersContainer.classList.add("finished");
  }
}

// ============================
// End Game Function (Lose)
// ============================
function endGame() {
  let div = document.createElement("div");
  let divText = document.createTextNode(`Game Over 😢, The Word Was "${randomValueValue}"`);
  div.appendChild(divText);
  div.className = "popup";
  document.body.appendChild(div);
}

// ============================
// Win Game Function (Win)
// ============================
function winGame() {
  let div = document.createElement("div");
  let message = "";

  if (wrongAttempts === 0) {
    message = `🎯 Perfect! You Won Without Any Mistake! Word: "${randomValueValue}"`;
  } else {
    message = `👏 You Won! You Made ${wrongAttempts} ${wrongAttempts === 1 ? "mistake" : "mistakes"} Only! Word: "${randomValueValue}"`;
  }

  let divText = document.createTextNode(message);
  div.appendChild(divText);
  div.className = "popup win";
  document.body.appendChild(div);
}
