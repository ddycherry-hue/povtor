const gmailInput = document.querySelector('#gmail_input');
const gmailButton = document.querySelector('#gmail_button');
const gmailResult = document.querySelector('#gmail_result');

const valid = /^[^\s@]+@gmail\.com$/;

gmailButton.addEventListener('click', () => {
    if(valid.test(gmailInput.value.trim())) {
        gmailResult.textContent = "Valid"
        gmailResult.style.color = "green"
    } else {
        gmailResult.textContent = "InValid"
        gmailResult.style.color = "red"
    }
})


const parentBlock = document.querySelector('#parent_block');
const childBlock = document.querySelector("#child_block");

let positionX = 0;
let positionY = 0;

const maxWidth = parentBlock.clientWidth - childBlock.offsetWidth;
const maxHeight = parentBlock.clientHeight - childBlock.offsetHeight;


const moveBlock = () => {
    if(positionX < maxWidth && positionY === 0) positionX++
    else if (positionX === maxWidth && positionY < maxHeight) positionY++;
    else if (positionY === maxHeight && positionX > 0) positionX--;
    else if (positionX === 0 && positionY > 0) positionY--;

    childBlock.style.left = `${positionX}px`;
    childBlock.style.top = `${positionY}px`;

    requestAnimationFrame(moveBlock)
}
moveBlock();

// hW 2 timer

const start = document.querySelector('#start')
const stop = document.querySelector('#stop')
const reset = document.querySelector('#reset')
const seconds = document.querySelector('#seconds')

let counter = 0;
let timer = null;

start.onclick = () => {
  if (timer !== null) return; // не запускаем второй интервал

  timer = setInterval(() => {
    counter++;
    seconds.textContent = counter;
  }, 1000);
};

stop.onclick = () => {
  clearInterval(timer);
  timer = null;
}

reset.onclick = () => {
  clearInterval(timer);
  timer = null;
  counter = 0;
  seconds.textContent = counter;
}