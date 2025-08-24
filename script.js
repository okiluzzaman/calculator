let choosenButton = document.querySelectorAll(".button");
let display = document.querySelector(".display");
let clearDisplay = document.querySelector("#clear");
let deleteDigit = document.querySelector("#delete");
let result = document.querySelector("#result");
let keypad = document.querySelector(".keypad");

choosenButton.forEach((button) => {
  button.addEventListener("click", (dets) => {
    let newValue = button.textContent;
    let displayValue = display.textContent;
    display.textContent = displayValue + newValue;
  });
});

choosenButton[10].addEventListener('click', (dets)=>{
    if(choosenButton[10].textContent == "."){
    choosenButton[10].style.pointerEvents = "none";}
})

choosenButton.forEach((dotButton) => {
  dotButton.addEventListener("click", (dets) => {
    if(dotButton.textContent=="+" || dotButton.textContent=="-" || dotButton.textContent=="X" || dotButton.textContent=="÷"){
      choosenButton[10].style.pointerEvents = "auto";
    }
  });
});