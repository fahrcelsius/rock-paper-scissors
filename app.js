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

function bothTurn() {
  const humanSelection = getHumanChoice();
  const computerSelection = getComputerChoice();
  playRound(humanSelection, computerSelection);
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
  } else if (computerChoice === humanChoice) {
    alert(`A tie! You both picked ${humanChoice}.`);
  } else {
    alert(`You typed '${humanChoice}', please pick rock, paper, or scissors. The round will restarted`);
    bothTurn();
  }
}

// function playGame() {
//   bothTurn();
//   bothTurn();
//   bothTurn();
//   bothTurn();
//   bothTurn();
//   if (humanScore > computerScore) {
//     alert(`You win! you: ${humanScore}, computer: ${computerScore}`);
//   } else if (humanScore < computerScore) {
//     alert(`You lose! computer: ${computerScore}, you: ${humanScore}`);
//   } else {
//     alert(`It's a tie! computer: ${computerScore}, you: ${humanScore}`);
//   }
// }

bothTurn();
