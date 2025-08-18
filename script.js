//console.log("Hello World");
function getComputerChoice(userInput){
    let num = userInput;
    if (num == 0){
        return "rock";
    }
    if (num == 1){
        return "paper";
    }
    if (num == 2){
        return "scissors";
    }
}


function getHumanChoice(){
    let userInput = prompt("enter a number 0-2: ");
    if (userInput == 0){
        return "rock";
    }
    if (userInput == 1){
        return "paper";
    }
    if (userInput == 2){
        return "scissors";
    }
}


function playRound(humanChoice, compChoice){
    humanChoice = humanChoice.toLowerCase();
    if (humanChoice == "rock" && compChoice == "rock"){
        console.log("its a tie. Rock vs Rock.");
    }
    if (humanChoice == "rock" && compChoice == "paper"){
        console.log("Computer wins. Rock vs Paper.");
        computerScore = computerScore + 1;
        console.log("Computer Score: " + computerScore);
    }
    if (humanChoice == "rock" && compChoice == "scissors"){
        console.log("Human wins. Rock vs Scissors.");
        humanScore = humanScore + 1;
    }
}

let humanScore = 0;
let computerScore = 0;

// need to make this random
let a = 1;
let compChoice = getComputerChoice(a);
let humanChoice = getHumanChoice();



