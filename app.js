console.log("")

// let user decide between rock, paper and scissors
// at the same time, computer decide too, which one it decide.
// tells the computer that rock beat scissors, scissors beat paper, and paper beat rock
// after the comparison of both sides, the computer shows the result.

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
  humanChoice.toLowerCase();
  computerChoice.toLowerCase();
  if (humanChoice === "rock" && computerChoice === "paper") {
    alert("You lose! Paper beats rock");
  }
}

const humanSelection = getHumanChoice();
const computerSelection = getComputerChoice();

playRound(humanSelection, computerSelection);
