let homeScoreDisplay = document.getElementById("home-score");
let guestScoreDisplay = document.getElementById("guest-score");

console.log(homeScoreDisplay);
console.log(guestScoreDisplay);

let homeScore = 0;
let guestScore = 0;

function home1() {
  homeScore++;
  homeScoreDisplay.textContent = homeScore;
}

function home2() {
  homeScore = homeScore + 2;
  homeScoreDisplay.textContent = homeScore;
}

function home3() {
  homeScore = homeScore + 3;
  homeScoreDisplay.textContent = homeScore;
}

function guest1() {
  guestScore++;
  guestScoreDisplay.textContent = guestScore;
}

function guest2() {
  guestScore = guestScore + 2;
  guestScoreDisplay.textContent = guestScore;
}

function guest3() {
  guestScore = guestScore + 3;
  guestScoreDisplay.textContent = guestScore;
}
