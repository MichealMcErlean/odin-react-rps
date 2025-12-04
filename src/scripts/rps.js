export function computerChoice() {
  switch (Math.floor(Math.random() * 3)) {
    case 0:
      return 'rock';
      break;
    case 1:
      return 'paper';
      break;
    case 2:
      return 'scissors'
      break;
    default:
      return null
  }
}

export function rpsRound(humanChoice) {
  const compChoice = computerChoice();
  let winner = null;
  if (humanChoice === compChoice) {
    winner = 'draw';
  } else if (
      (humanChoice === 'rock' && compChoice === 'scissors') ||
      (humanChoice === 'scissors' && compChoice === 'paper') ||
      (humanChoice === 'paper' && compChoice === 'rock') 
    ) {
      winner = 'human';
  } else {
    winner = 'computer'
  }
  return {
    human: humanChoice,
    comp: compChoice,
    winner: winner
  }
}