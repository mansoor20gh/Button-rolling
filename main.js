const cover = document.querySelector("#cover");
const btn = document.querySelector("#join-btn");
const roll = document.querySelector("#roll");
const leftCoverPrevious = 529;

cover.addEventListener("animationend", (animation) => {
  if (animation.animationName == "hide") {
    rotateCover();
    rotateBtn();
  } else if (animation.animationName == "rotateCover") {
    animationBack();
  }
});

function rotateBtn() {
  btn.style.animation = "rotateBtn 2s linear forwards 1";
}
function rotateCover() {
  cover.style.animation = "rotateCover 2s linear forwards  1";
  //   cover.style.top = "280px";
  cover.classList.add("rotate");
  cover.classList.add("rotateCover");
  cover.style.left = "529px";
}

function animationBack() {
  const m = getComputedStyle(roll);
  cover.style.animation = "backCover 1s linear forwards 1";
  cover.style.top = "421px";
  cover.style.left = "608px";
  cover.style.transform = "rotate(-90deg)";
// add animation for roll
  roll.style.animation = "backRoll 1s linear forwards 1";
  roll.style.left = "240px";
}
