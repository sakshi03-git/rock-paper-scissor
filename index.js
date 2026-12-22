const options = ["rock", "paper", "scissor"];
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
    
}
getComputerChoice();
getHumanChoice();