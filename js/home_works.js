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

let position = 0;
const maxpos = 448;

const moveLeft = () => {
  if (position < maxpos) {
    position++;
    childBlock.style.left = position + "px";
    requestAnimationFrame(moveLeft);
  }
};

moveLeft();