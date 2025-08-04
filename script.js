function getComputerChoice(){
    let num= Math.random();
    let random= Math.floor(num*3);
    if(random===0) {return "rock";}
     if(random===1) {return "paper";}
     else { return "scissors";}
}
<<<<<<< HEAD
//function getHumanChoice(){
   // const choice=prompt("Please Enter your choice!!!");
   // return choice;
//}
let humanScore=0;
let computerScore=0;
function playRound(humanChoice){
   //let humanChoice=getHumanChoice();
=======
function getHumanChoice(){
    const choice=prompt("Please Enter your choice!!!");
    return choice;
}
let humanScore=0;
let computerScore=0;
function playRound(){
   let humanChoice=getHumanChoice();
>>>>>>> ead911a4a68d6aecd6d06d3ee8b018263d776d5f
   let human=humanChoice.toLowerCase();
   let computerChoice=getComputerChoice();
   let computer=computerChoice.toLowerCase();
   if(human==computer) console.log("You are tied!!!");
   else if(human=="rock" && computer=="paper") {console.log("You Lose! Paper beats Rock.");computerScore++;}
   else if(human=="paper" && computer=="rock") {console.log("You Win! Paper beats Rock."); humanScore++;}
   else if(human=="scissors" && computer=="rock") {console.log("You Lose! Rock beats Scissors.");computerScore++;}
   else if(computer=="scissors" && human=="rock") {console.log("You Win! Rock beats Scissors.");humanScore++;}
  else if(human=="scissors" && computer=="paper") {console.log("You Win! Scissors beats Paper.");humanScore++;}
  else  {console.log("You Lose! Scissors beats Paper."); computerScore++;}
  return "";
}
<<<<<<< HEAD
/*function playGame(){
=======
function playGame(){
>>>>>>> ead911a4a68d6aecd6d06d3ee8b018263d776d5f
    for(let i=0;i<5;i++){
        playRound();
    }
    if(humanScore>computerScore) console.log("You Won "+ humanScore+" Out of 5 games!!! " );
    if (computerScore>humanScore) console.log("You Lost "+ computerScore+" Out of 5 games!!! ");
    else{ console.log("You are Tied With a Score of "+ computerScore);}
    return "";
<<<<<<< HEAD
}*/
//console.log(playGame());
document.getElementById('rock').addEventListener("click",()=>playRound('rock'));
document.getElementById('paper').addEventListener("click",()=>playRound('paper'));
document.getElementById('scissors').addEventListener("click",()=>playRound('scissors'));
=======
}
console.log(playGame());
>>>>>>> ead911a4a68d6aecd6d06d3ee8b018263d776d5f
