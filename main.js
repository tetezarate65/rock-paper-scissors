console.log("Hello World");

function getComputerChoice() {
    const choices = ['rock', 'paper', 'scissors'];
    let randomIndex = Math.random() * 3;
    randomIndex = Math.floor(randomIndex);
    return choices[randomIndex];
}

function getHumanChoice () {
    let userInput = prompt("Type rock, paper or scissors");
    userInput = userInput.toLowerCase();
    if (userInput === 'rock' || userInput === 'paper' || userInput === 'scissors') {
        return userInput;
    } else {
        console.log("Invalid input, please try again.");
        return getHumanChoice();
    }
}



function playRound() {

    const humanChoice = getHumanChoice();
    const computerChoice = getComputerChoice();

    if (humanChoice === computerChoice) {
        console.log("It's a tie!");
    } else if (
        (humanChoice === "rock" && computerChoice === "scissors") || 
        (humanChoice === "paper" && computerChoice === "rock") ||
        (humanChoice === "scissors" && computerChoice === "paper")
    ) {
        humanScore++;
        console.log("You win! " + humanChoice + " beats " + computerChoice);
    } else {
        computerScore++;
        console.log("You lose! " + computerChoice + " beats " + humanChoice);
    }
}

let humanScore = 0;
let computerScore = 0;

function playGame() {
    console.log("Welcome to Rock, Paper, Scissors!");
    for (let i = 0; i < 5; i++) {
        playRound();
    }

    if (humanScore > computerScore) {
        console.log("You win the game! Final score: You " + humanScore + " - Computer " + computerScore);
    } else if (humanScore < computerScore) {
        console.log("You lose the game! Final score: You " + humanScore + " - Computer " + computerScore);
    } else {
        console.log("The game is a tie! Final score: You " + humanScore + " - Computer " + computerScore);
    }
    console.log("Thanks for playing!");
}

playGame();