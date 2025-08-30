const cover = document.querySelector("#cover");
const btn = document.querySelector("#join-btn");
const roll = document.querySelector("#roll");
const leftCoverPrevious = 529;

cover.addEventListener("animationend", () => {
  rotateBtn();
  rotateCover();
});

function rotateBtn() {
    btn.style.animation = "rotateBtn 2s linear 1";
}
function rotateCover() {
  cover.style.animation = "rotateCover 2s linear 1";
  //   cover.style.top = "280px";
  cover.classList.add("rotate");
  cover.style.left = "529px";
}
