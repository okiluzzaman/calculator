let choosenButton = document.querySelectorAll(".button");
let display = document.querySelector(".display");
let clearDisplay = document.querySelector("#clear");
let deleteDigit = document.querySelector("#delete");
let result = document.querySelector("#result");
let keypad = document.querySelector(".keypad");
let displayContent = display.textContent;

// Show input on typing numbers or clicking buttons from keyboard
choosenButton.forEach((button) => {
  button.addEventListener("click", (dets) => {
    let newValue = button.textContent;
    displayContent = displayContent + newValue;
    display.textContent = displayContent;
  });
});
window.addEventListener("keydown", (dets) => {
  if((Number(dets.key) >= 0 && Number(dets.key) <= 9) || dets.key == "+" || dets.key == "-" || dets.key == "*" || dets.key == "/" || dets.key === "."){
    displayContent = displayContent + dets.key;
    display.textContent = displayContent;
    console.log(displayContent.length);
  }
  if(dets.key){
    choosenButton[10].style.pointerEvents = "none";
  }
});

// Disable/Enable the dot button based on its usage
choosenButton[10].addEventListener('click', (dets)=>{
    if(choosenButton[10].textContent == "."){
    choosenButton[10].style.pointerEvents = "none";
    }
});
choosenButton.forEach((dotButton) => {
  dotButton.addEventListener("click", (dets) => {
    if(dotButton.textContent=="+" || dotButton.textContent=="-" || dotButton.textContent=="x" || dotButton.textContent=="÷"){
      choosenButton[10].style.pointerEvents = "auto";
    }
  });
});

// Remove elements on clicking/pressing backspace or delete button
window.addEventListener("keydown", (dets) => {
  if (dets.key === "Backspace" || dets.key === "Delete") {
    displayContent = displayContent.slice(0, -1);
    display.textContent = displayContent;
  }
});
deleteDigit.addEventListener("click", (dets) => {
    displayContent = displayContent.slice(0, -1);
    display.textContent = displayContent;
});

// Clear display on clicking clear button or pressing 'c' key
clearDisplay.addEventListener("click", (dets) => {
  displayContent = "";
  display.textContent = displayContent;
  choosenButton[10].style.pointerEvents = "auto";
});
window.addEventListener("keydown", (dets) => {
  if(dets.key === "c" || dets.key === "C"){
    displayContent = "";
    display.textContent = displayContent;
    choosenButton[10].style.pointerEvents = "auto";
  }
});