function getComputerChoice() {
  let computerPick = Math.random();
  if (computerPick <= 0.33) {
    computerPick = "Paper";
    computerSide.textContent = "Paper";
    computerSide.style.color = "black";
  } else if (computerPick <= 0.66) {
    computerPick = "Rock";
    computerSide.textContent = "Rock";
    computerSide.style.color = "black";
  } else {
    computerPick = "Scissors";
    computerSide.textContent = "Scissors";
    computerSide.style.color = "black";
  }
  return computerPick;
}

function bothTurn() {
  const humanSelection = getHumanChoice();
  const computerSelection = getComputerChoice();
  playRound(humanSelection, computerSelection);
}

function playRound(humanChoice, computerChoice) {
  if (humanChoice === "Rock" && computerChoice === "Paper"
    || humanChoice === "Paper" && computerChoice === "Scissors"
    || humanChoice === "Scissors" && computerChoice === "Rock") {
    gameStatus.textContent = "You Lose"
    gameStatus.style.color = "rgb(184, 0, 0)";
    computerScore++;
    updateScoreDisplay()
  } else if (humanChoice === "Rock" && computerChoice === "Scissors"
    || humanChoice === "Paper" && computerChoice === "Rock"
    || humanChoice === "Scissors" && computerChoice === "Paper") {
    gameStatus.textContent = "You Win"
    gameStatus.style.color = "rgb(45, 158, 4)"
    humanScore++;
    updateScoreDisplay()
  } else {
    gameStatus.textContent = "A Draw"
    gameStatus.style.color = "rgb(4, 84, 158)";
    updateScoreDisplay()
  }
}

// bothTurn();

let humanScore = 0;
let computerScore = 0;

let playerPaper = document.querySelector(".paper");
let playerRock = document.querySelector(".rock");
let playerScissors = document.querySelector(".scissors");

let playerSide = document.querySelector(".playerSide");
let computerSide = document.querySelector(".computerSide");

let gameStatus = document.querySelector(".gameStatus");

let playerScoreValue = document.querySelector(".playerScore");
let computerScoreValue = document.querySelector(".computerScore");

function updateScoreDisplay() {
  playerScoreValue.textContent = humanScore;
  computerScoreValue.textContent = computerScore;
}

function playerChoice(value) {
  playerSide.textContent = value;
  playerSide.style.color = "black";
  getComputerChoice();
  const humanSelection = value; 
  const computerSelection = getComputerChoice();
  playRound(humanSelection, computerSelection);
  if (humanScore >= 10) {
    gameStatus.textContent = "YOU WON!";
    removeHandler();
  } else if (computerScore >= 10) {
    gameStatus.textContent = "YOU LOSE!";
    removeHandler();
  }
}

function removeHandler() {
  playerPaper.removeEventListener("click", () => playerChoice());
}

playerPaper.addEventListener("click", () => playerChoice("Paper"));

playerRock.addEventListener("click", () => playerChoice("Rock"));

playerScissors.addEventListener("click", () => playerChoice("Scissors"));
