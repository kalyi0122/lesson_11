//  let incrementBtn = document.getElementById("increment")
//  let count = document.getElementById("count")
//  let timer = 0;

//  function setNumber(){
//      timer++;

//     count.innerHTML = timer

// }
// incrementBtn.addEventListener("click", setNumber)
// function set() {
//    if(timer > 0){
//     timer--;
//     count.innerHTML =timer
//    }
// }

// decrement.addEventListener("click", set)
// _________________________________________1
const cube = document.getElementById('cube');
const step = 10;
let x = 0;
let y = 0;

document.addEventListener('keydown', function (event) {

const container = document.getElementById("container");
const maxX = container.clientWidth - cube.clientWidth;
const maxY = container.clientHeight - cube.clientHeight;

  if (event.keyCode === 38) { 
    y = Math.max(0, y - step);
  } else if (event.keyCode === 40) { 
    y = Math.min(maxY, y + step);
  } else if (event.keyCode === 37) { 
    x = Math.max(0, x - step);
  } else if (event.keyCode === 39) { 
    x = Math.min(maxX, x + step);
  }

  cube.style.left = x + "px";
  cube.style.top = y + "px";
});