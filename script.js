const display = document.getElementById("display");
const buttons = document.querySelector(".buttons");

let currentValue = "0";
let previousValue = null;
let operator = null;
let shouldReset = false;

const renderDisplay = () => {
  display.value = currentValue;
};

function appendNumber(digit) {
  if (shouldReset || currentValue === "Error") {
    currentValue = digit;
    shouldReset = false;
  } else {
    currentValue = currentValue === "0" ? digit : currentValue + digit;
  }
  renderDisplay();
}

function appendDecimal() {
  if (shouldReset || currentValue === "Error") {
    currentValue = "0";
    shouldReset = false;
  }
  if (!currentValue.includes(".")) {
    currentValue += ".";
  }
  renderDisplay();
}

function chooseOperator(nextOp) {
  if (currentValue === "Error") return;
  previousValue = Number(currentValue);
  operator = nextOp;
  shouldReset = true;
}

function computeResult() {
  if (operator === null || previousValue === null) return;
  const secondValue = Number(currentValue);
  let result;

  switch (operator) {
    case "+": result = previousValue + secondValue; break;
    case "-": result = previousValue - secondValue; break;
    case "*": result = previousValue * secondValue; break;
    case "/": result = secondValue === 0 ? "Error" : previousValue / secondValue; break;
    default: return;
  }

  currentValue = result === "Error" ? "Error" : String(Number(result.toFixed(10)));
  previousValue = null;
  operator = null;
  shouldReset = true;
  renderDisplay();
}

function clearCalculator() {
  currentValue = "0";
  previousValue = null;
  operator = null;
  shouldReset = false;
  renderDisplay();
}

function deleteLastDigit() {
  if (shouldReset || currentValue === "Error" || currentValue.length === 1) {
    currentValue = "0";
  } else {
    currentValue = currentValue.slice(0, -1);
  }
  shouldReset = false;
  renderDisplay();
}

buttons.addEventListener("click", (event) => {
  const btn = event.target.closest("button");
  if (!btn) return;

  if (btn.dataset.number !== undefined) return appendNumber(btn.dataset.number);
  if (btn.dataset.operator) return chooseOperator(btn.dataset.operator);

  const handlers = {
    decimal: appendDecimal,
    calculate: computeResult,
    clear: clearCalculator,
    delete: deleteLastDigit
  };
  handlers[btn.dataset.action]?.();
});
