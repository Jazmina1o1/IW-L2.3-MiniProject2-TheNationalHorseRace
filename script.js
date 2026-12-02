console.log("Script Running");

const changePosition = (horse, position) => (position <= 5 ? horse.style.setProperty('grid-column', position) : null);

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
const colors = ["Blue", "Pink", "Brown", "Rainbow"];

// OnClick Functions Here
const advance = (e) => {
  const color = e.target.value;
  const horse = horses[color];
  horse.position += 1;
  changePosition(horse.horse, horse.position);
  horse.horse.alt = `${color} horse at position ${horse.position} out of 5`;
  const displayColor = `${color[0].toUpperCase()}${color.slice(1)}`;
  checkWinner(horse.position, displayColor);
};

const restartRace = () => {
  Object.entries(horses).forEach(([color, horse]) => {
    horse.position = 1;
    changePosition(horse.horse, horse.position);
    horse.horse.alt = `${color} horse at position 1 out of 5`;
    horse.button.disabled = false;
  });
  winner.innerHTML = "";
  restartButton.style.display = "none";
};

// Check for a winner
const checkWinner = (position, color) => {
  if (position === 5) {
    winner.innerHTML = `${color} is the Winner!`;
    Object.values(horses).forEach(({ button }) => {
      button.disabled = true;
    });
    restartButton.style.display = "block";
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

// Event Listeners Here
Object.values(horses).forEach(({ button }) => {
  button.addEventListener("click", advance);
});
restartButton.addEventListener("click", restartRace);
stepsButton.addEventListener("click", showSteps);
colorButton.addEventListener("click", showChosenHorse);
