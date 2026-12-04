console.log("Script Running");

const FINISH_POSITION = 9;
const WIN_POSITION = 10;
const changePosition = (horse, position) => (position <= WIN_POSITION ? horse.style.setProperty('grid-column', position) : null);

const horses = {
  blue: {
    position: 1,
    button: document.querySelector("#blue-button"),
    horse: document.querySelector("#blue-horse")
  },
  pink: {
    position: 1,
    button: document.querySelector("#pink-button"),
    horse: document.querySelector("#pink-horse")
  },
  brown: {
    position: 1,
    button: document.querySelector("#brown-button"),
    horse: document.querySelector("#brown-horse")
  },
  rainbow: {
    position: 1,
    button: document.querySelector("#rainbow-button"),
    horse: document.querySelector("#rainbow-horse")
  }
};
const winner = document.querySelector("#winner");
const restartButton = document.querySelector("#restart-button");
const stepsButton = document.querySelector("#steps-button");
const stepsOutput = document.querySelector("#steps");
const colorButton = document.querySelector("#color-button");
const chosenHorseOutput = document.querySelector("#chosen-horse");
const magicButton = document.querySelector("#magic-button");
const magicOutput = document.querySelector("#magic-result");
const confetti = document.querySelector("#confetti");
const colors = ["Blue", "Pink", "Brown", "Rainbow"];
// The time it stops variable for the rainbow horse animation
let thingAnimationTimeout;
const getHorseDescription = (color) => color === "rainbow" ? "thing" : `${color} horse`;

const animateThing = () => {
  window.clearTimeout(thingAnimationTimeout);
  horses.rainbow.horse.src = "img/thing.gif";
  thingAnimationTimeout = window.setTimeout(() => {
    horses.rainbow.horse.src = "img/thing-still.png";
    thingAnimationTimeout = undefined;
  }, 700);
};

// OnClick Functions Here
const advance = (e) => {
  const color = e.target.value;
  const horse = horses[color];
  horse.position += 1;
  changePosition(horse.horse, horse.position);
  horse.horse.alt = `${getHorseDescription(color)} at position ${horse.position} out of ${WIN_POSITION}`;
  if (color === "rainbow") {
    animateThing();
  }
  const displayColor = `${color[0].toUpperCase()}${color.slice(1)}`;
  checkWinner(horse.position, displayColor);
};

const restartRace = () => {
  window.clearTimeout(thingAnimationTimeout);
  thingAnimationTimeout = undefined;
  Object.entries(horses).forEach(([color, horse]) => {
    //changes the display of it gif
    horse.position = 1;
    changePosition(horse.horse, horse.position);
    horse.horse.alt = `${getHorseDescription(color)} at position 1 out of ${WIN_POSITION}`;
    horse.button.disabled = false;
  });
  horses.rainbow.horse.src = "img/thing-still.png"; 
  winner.innerHTML = "";
  restartButton.style.display = "none";
  magicButton.disabled = false;
  confetti.innerHTML = "";
  magicOutput.innerHTML = "";
};

// Check for a winner
const checkWinner = (position, color) => {
  if (position === WIN_POSITION) {
    winner.innerHTML = `${color} is the Winner!`;
    Object.values(horses).forEach(({ button }) => {
      button.disabled = true;
    });
    magicButton.disabled = true;
    restartButton.style.display = "block";
    createConfetti();
  }
};

const showSteps = () => {
  const randomNumber = Math.floor(Math.random() * 3);
  stepsOutput.innerHTML = randomNumber;
};

const showChosenHorse = () => {
  const randomNumber = Math.floor(Math.random() * 4);
  chosenHorseOutput.innerHTML = colors[randomNumber];
};
// Magic Boost Function
const useMagicBoost = () => {
  const randomHorse = Math.floor(Math.random() * 4);
  const boost = Math.floor(Math.random() * 2) + 1;
  const color = ["blue", "pink", "brown", "rainbow"][randomHorse];
  const displayColor = colors[randomHorse];
  const horse = horses[color];
  const oldPosition = horse.position;
  const newPosition = Math.min(horse.position + boost, WIN_POSITION);
//  new kinda of the horse's position and the display
  horse.position = newPosition;
  changePosition(horse.horse, newPosition);
  horse.horse.alt = `${getHorseDescription(color)} at position ${newPosition} out of ${WIN_POSITION}`;
  if (color === "rainbow") {
    animateThing();
  }
  magicOutput.innerHTML = `${displayColor} +${newPosition - oldPosition}!`;
  checkWinner(newPosition, displayColor);
};
// Created Confetti Function yay
const createConfetti = () => {
  confetti.innerHTML = "";
  const colorsToUse = ["#fd3939", "#f3c614", "#36cf4b", "#286dce", "#7a20ce"];
// 50 confetti pieces and randomize their position,delay,color,and rotation :D
  for (let i = 0; i < 50; i += 1) {
    const piece = document.createElement("span");
    piece.style.setProperty("--x", `${Math.floor(Math.random() * 101)}vw`);
    piece.style.setProperty("--delay", `${Math.random() * 0.7}s`);
    piece.style.setProperty("--color", colorsToUse[i % colorsToUse.length]);
    piece.style.setProperty("--rotation", `${Math.floor(Math.random() * 360)}deg`);
    confetti.appendChild(piece);
  }
};

// Event Listeners Here
Object.values(horses).forEach(({ button }) => {
  button.addEventListener("click", advance);
});
restartButton.addEventListener("click", restartRace);
stepsButton.addEventListener("click", showSteps);
colorButton.addEventListener("click", showChosenHorse);
magicButton.addEventListener("click", useMagicBoost);
