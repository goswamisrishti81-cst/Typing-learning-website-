
// Get HTML elements
let timer = document.getElementById("timer");
let typingArea = document.getElementById("typingArea");
let textToType = document.getElementById("textToType");

let startBtn = document.getElementById("startBtn");
let restartBtn = document.getElementById("restartBtn");

let wpm = document.getElementById("wpm");
let accuracy = document.getElementById("accuracy");
let correct = document.getElementById("correct");
let incorrect = document.getElementById("incorrect");

let message = document.getElementById("message");

// Store the original paragraph
let originalText = textToType.innerText.trim();

// Timer variables
let timeLeft = 60;
let timerInterval = null;
let testStarted = false;


// Start the typing test
function startTest() {

    // Prevent starting another timer
    if (testStarted) {
        return;
    }

    testStarted = true;

    typingArea.disabled = false;
    typingArea.focus();

    startBtn.disabled = true;

    message.innerText = "Start typing! Good luck!";

    // Start countdown
    timerInterval = setInterval(function () {

        timeLeft--;

        timer.innerText = timeLeft;

        updateResults();

        // Stop when time is over
        if (timeLeft <= 0) {
            endTest();
        }

    }, 1000);
}


// Calculate typing results
function updateResults() {

    let typedText = typingArea.value;

    let correctCount = 0;
    let incorrectCount = 0;

    // Check each typed character
    for (let i = 0; i < typedText.length; i++) {

        if (typedText[i] === originalText[i]) {
            correctCount++;
        } else {
            incorrectCount++;
        }

    }

    // Calculate accuracy
    let totalCharacters = typedText.length;

    let accuracyValue = 0;

    if (totalCharacters > 0) {
        accuracyValue =
            (correctCount / totalCharacters) * 100;
    }

    // Calculate elapsed time in minutes
    let elapsedTime = 60 - timeLeft;
    let elapsedMinutes = elapsedTime / 60;

    // Calculate Words Per Minute
    let wpmValue = 0;

    if (elapsedMinutes > 0) {
        wpmValue =
            (correctCount / 5) / elapsedMinutes;
    }

    // Display results
    wpm.innerText = Math.round(wpmValue);

    accuracy.innerText =
        Math.round(accuracyValue) + "%";

    correct.innerText = correctCount;

    incorrect.innerText = incorrectCount;

}


// Stop the test
function endTest() {

    clearInterval(timerInterval);

    typingArea.disabled = true;
    startBtn.disabled = true;

    testStarted = false;

    message.innerText = "Test completed! Check your results.";

    updateResults();
}


// Restart the test
function restartTest() {

    // Stop the previous timer
    clearInterval(timerInterval);

    // Reset timer
    timeLeft = 60;
    timer.innerText = 60;

    // Clear typing area
    typingArea.value = "";
    typingArea.disabled = true;

    // Reset results
    wpm.innerText = 0;
    accuracy.innerText = "0%";
    correct.innerText = 0;
    incorrect.innerText = 0;

    // Reset buttons and status
    testStarted = false;
    startBtn.disabled = false;

    message.innerText =
        "Press Start Test when you are ready!";
}


// Start button click
startBtn.addEventListener("click", startTest);


// Restart button click
restartBtn.addEventListener("click", restartTest);


// Update results whenever the user types
typingArea.addEventListener("input", updateResults);
