let userScore = 0;
let aiScore = 0;

const choices = document.querySelectorAll(".choice");
const msg = document.querySelector("#msg");
const userScoreEl = document.querySelector("#user-score");
const aiScoreEl = document.querySelector("#ai-score");

// function to generate a random choice for the AI
const generateAIChoice = () => {
  // rock, paper, scissors
  const aiChoices = ["rock", "paper", "scissors"];
  const randomIndex = Math.floor(Math.random() * 3);
  return aiChoices[randomIndex];
};

// function to show the winner
const showWinner = (userWin, userChoice, aiChoice) => {
  if (userWin) {
    userScore++;
    userScoreEl.innerText = userScore;
    msg.style.backgroundColor = "green";
    msg.textContent = `Congratulations! You win! ${userChoice} beats ${aiChoice}`;
  } else {
    aiScore++;
    aiScoreEl.innerText = aiScore;
    msg.textContent = `Sorry! You lose ${aiChoice} beats ${userChoice}`;
    msg.style.backgroundColor = "red";
  }
};

// function to determine the winner
const drawGame = () => {
  msg.textContent = `It's a draw! Try again`;
  msg.style.backgroundColor = "black";
};

// function for AI to play the game
const playGame = (userChoice) => {
  // Generate a random choice for the AI -> modular way of programming
  const aiChoice = generateAIChoice();

  // determine the winner of the tug of war
  if (userChoice === aiChoice) {
    // draw game first condition
    drawGame();
  } else {
    let userWin = true;
    if (userChoice === "rock") {
      //  paper beats rock
      userWin = aiChoice === "paper" ? false : true;
    } else if (userChoice === "paper") {
      // rock beats scissors && scissors beats paper
      userWin = aiChoice === "scissors" ? false : true;
    } else {
      // scissors beats paper && rock beats scissors
      userWin = aiChoice === "rock" ? false : true;
    }
    showWinner(userWin, userChoice, aiChoice);
  }
};

// Add event listeners to the chocies
choices.forEach((choice) => {
  choice.addEventListener("click", () => {
    const userChoice = choice.getAttribute("id");
    playGame(userChoice);
  });
});
