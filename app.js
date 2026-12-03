let boxes = document.querySelectorAll(".box");
let reset_btn = document.querySelector(".reset-btn");
let resetScoresBtn = document.querySelector(".reset-scores-btn");
let newgamebtn = document.querySelector("#new-btn");
let msgcontainer = document.querySelector(".msg-container");
let msg = document.querySelector("#msg");
let xScoreDisplay = document.querySelector("#x-score");
let oScoreDisplay = document.querySelector("#o-score");
let count = 1;
let xScore = 0;
let oScore = 0;

let turnO = true;
const winPatterns = [
  [0, 1, 2],
  [0, 3, 6],
  [0, 4, 8],
  [1, 4, 7],
  [2, 5, 8],
  [2, 4, 6],
  [3, 4, 5],
  [6, 7, 8],
];
const resetgame = () => {
  turnO = true;
  enablebox();
  msgcontainer.classList.add("hide");
  count = 1;
};
boxes.forEach((box) => {
  box.addEventListener("click", () => {
    if (turnO) {
      box.innerText = "X";
      box.style.color = "#355070";
      turnO = false;
    } else {
      box.innerText = "O";
      box.style.color = "#e56b6f";
      turnO = true;
    }
    box.disabled = true; //disable button
    if (!checkWinner()) {
      if (count === 9) {
        msg.innerText = "Match Draw";
        msgcontainer.classList.remove("hide");
        disablebox();
      } else {
        count++;
      }
    }
  });
});
const disablebox = () => {
  for (let box of boxes) {
    box.disabled = true;
  }
};
const enablebox = () => {
  for (let box of boxes) {
    box.disabled = false;
    box.innerText = "";
  }
};
const showWinner = (winner) => {
  msg.innerText = `Congratulations, Winner is ${winner}`;
  msgcontainer.classList.remove("hide");
  disablebox();
  if (winner === "X") {
    xScore++;
    xScoreDisplay.innerText = xScore;
  } else {
    oScore++;
    oScoreDisplay.innerText = oScore;
  }
};
const checkWinner = () => {
  for (let pattern of winPatterns) {
    let pos1val = boxes[pattern[0]].innerText;
    let pos2val = boxes[pattern[1]].innerText;
    let pos3val = boxes[pattern[2]].innerText;

    if (pos1val != "" && pos2val != "" && pos3val != "") {
      if (pos1val == pos2val && pos2val == pos3val) {
        showWinner(pos1val);
        return true;
      }
    }
  }
  return false;
};
newgamebtn.addEventListener("click", resetgame);
reset_btn.addEventListener("click", resetgame);
resetScoresBtn.addEventListener("click", () => {
  xScore = 0;
  oScore = 0;
  xScoreDisplay.innerText = xScore;
  oScoreDisplay.innerText = oScore;
});
