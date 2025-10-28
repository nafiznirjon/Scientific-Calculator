const display = document.getElementById("display");
const history = document.getElementById("history");

let current = "";
let operator = null;
let previous = "";

function updateDisplay() {
  display.textContent = current || "0";
}

document.querySelectorAll(".btn").forEach(btn => {
  btn.addEventListener("click", () => {
    const number = btn.dataset.number;
    const action = btn.dataset.action;
    const func = btn.dataset.func;

    if (number !== undefined) {
      if (current === "0" && number !== ".") current = "";
      current += number;
      updateDisplay();
    }

    else if (action === "clear") {
      current = "";
      previous = "";
      operator = null;
      history.textContent = "";
      updateDisplay();
    }

    else if (["add", "subtract", "multiply", "divide"].includes(action)) {
      if (current) previous = current;
      operator = action;
      current = "";
      history.textContent = previous + " " + btn.textContent;
    }

    else if (action === "equals") {
      if (operator && previous && current) {
        let a = parseFloat(previous);
        let b = parseFloat(current);
        switch (operator) {
          case "add": current = a + b; break;
          case "subtract": current = a - b; break;
          case "multiply": current = a * b; break;
          case "divide": current = a / b; break;
        }
        history.textContent = "";
        updateDisplay();
        previous = "";
        operator = null;
      }
    }

    else if (func) {
      let val = parseFloat(current || "0");
      switch (func) {
        case "sin": current = Math.sin(val * Math.PI / 180); break;
        case "cos": current = Math.cos(val * Math.PI / 180); break;
        case "tan": current = Math.tan(val * Math.PI / 180); break;
        case "log": current = Math.log10(val); break;
        case "ln": current = Math.log(val); break;
        case "sqrt": current = Math.sqrt(val); break;
        case "square": current = Math.pow(val, 2); break;
        case "cube": current = Math.pow(val, 3); break;
        case "pow":
          previous = val;
          operator = "power";
          current = "";
          history.textContent = previous + "^";
          return;
        case "inv": current = 1 / val; break;
        case "pi": current = Math.PI; break;
        case "e": current = Math.E; break;
      }
      updateDisplay();
    }

    if (operator === "power" && action === "equals") {
      current = Math.pow(previous, parseFloat(current));
      operator = null;
      previous = "";
      updateDisplay();
    }
  });
});

updateDisplay();
