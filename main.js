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



function playRound(humanChoice, computerChoice) {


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

    numRounds++;
}

let humanScore = 0;
let computerScore = 0;

let numRounds = 0;

function checkGame() {
    
    if (numRounds <= 0) {
        console.log("Welcome to Rock, Paper, Scissors!");
    }
    else if (numRounds > 0 && numRounds < 5) {
        console.log("Rounds left: " + (5 - numRounds));
    } else {
        if (humanScore > computerScore) {
            alert("You win the game! Final score: \n Human - " + humanScore + " to Computer - " + computerScore);
        } else if (computerScore > humanScore) {
            alert("You lose the game! Final score: \n Human - " + humanScore + " to Computer - " + computerScore);
        } else {
            alert("The game is a tie! Final score: \n Human - " + humanScore + " to Computer - " + computerScore);
        }
    }
}


const rockButton = document.getElementById('rock');
const paperButton = document.getElementById('paper');
const scissorsButton = document.getElementById('scissors');

rockButton.addEventListener('click', () => {
    playRound('rock', getComputerChoice());
    updateScores();
    checkGame();
});

paperButton.addEventListener('click', () => {
    playRound('paper', getComputerChoice());
    updateScores();
    checkGame();
});

scissorsButton.addEventListener('click', () => {
    playRound('scissors', getComputerChoice());
    updateScores();
    checkGame();
});

const humanScoreDisplay = document.getElementById('humanScore');
const computerScoreDisplay = document.getElementById('computerScore');

function updateScores() {
    humanScoreDisplay.textContent = `Human: ${humanScore}`;
    computerScoreDisplay.textContent = `Computer: ${computerScore}`;
}
