function getComputerChoice() {
  let computerSide = Math.random();
  if (computerSide <= 0.33) {
    computerSide = "paper";
  } else if (computerSide <= 0.66) {
    computerSide = "rock";
  } else {
    computerSide = "scissors";
  }
  return computerSide;
}

function getHumanChoice() {
  let humanSide = prompt("please choose between rock, paper, and scissors");
  return humanSide;
}

let humanScore = 0;
let computerScore = 0;

function playRound(humanChoice, computerChoice) {
  humanChoice = humanChoice.toLowerCase();
  computerChoice = computerChoice.toLowerCase();
  if (humanChoice === "rock" && computerChoice === "paper"
    || humanChoice === "paper" && computerChoice === "scissors"
    || humanChoice === "scissors" && computerChoice === "rock") {
    alert(`You lose! Computer picked ${computerChoice}.`);
    computerScore++;
  } else if (humanChoice === "rock" && computerChoice === "scissors"
    || humanChoice === "paper" && computerChoice === "rock"
    || humanChoice === "scissors" && computerChoice === "paper") {
    alert(`You win! Computer picked ${computerChoice}.`);
    humanScore++;
  } else {
    alert(`A tie! You both picked ${humanChoice}.`);
  }
}

const humanSelection = getHumanChoice();
const computerSelection = getComputerChoice();

function playGame() {
  playRound(humanSelection, computerSelection);
  if (humanScore > computerScore) {
    alert("You win!");
  } else if (humanScore < computerScore) {
    alert("You lose!");
  } else {
    alert("It's a tie!");
  }
}

playGame();
