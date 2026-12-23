const options = ["rock", "paper", "scissors"];
let humanScore = 0;
let computerScore = 0;

function getComputerChoice(){
    const choice = options[Math.floor(Math.random() * options.length)];
    return(choice);
}

function getHumanChoice() {
  let choice = prompt("choose rock, paper and scissors :");
  choice = choice.toLowerCase();
return choice;
}

function playRound(humanChoice, computerChoice) {
     if (humanChoice === computerChoice){
      console.log("It's a tie.");
     }else if (
      (humanChoice === "rock" && computerChoice === "scissors") || 
      (humanChoice === "paper" && computerChoice === "rock") || 
      (humanChoice === "scissors" && computerChoice === "paper")
    ){
      console.log("Human wins.");
     }else {
      console.log("computer wins.");
     }
}
const computerSelection = getComputerChoice();
const humanSelection = getHumanChoice();

playRound(humanSelection, computerSelection);

getComputerChoice();
getHumanChoice();