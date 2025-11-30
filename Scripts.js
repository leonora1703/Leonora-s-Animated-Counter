let count = 0;

// Auto counter interval (global so we can control it)
let autoCount = setInterval(autoIncrease, 1000);

function autoIncrease() {
  count++;
  updateDisplay();
}

function updateDisplay() {
  const display = document.getElementById("display");
  
  display.innerText = count;

  // Restart animation
  display.classList.remove("animate");
  void display.offsetWidth;
  display.classList.add("animate");
}

function increase() {
  count++;
  updateDisplay();

  // Restart auto counting
  resetAutoCounter();
}

function decrease() {
  count--;
  updateDisplay();

  // Restart auto counting so it doesn't override your click
  resetAutoCounter();
}

function resetCounter() {
  count = 0;
  updateDisplay();

  // Restart auto counting
  resetAutoCounter();
}

function resetAutoCounter() {
  clearInterval(autoCount);
  autoCount = setInterval(autoIncrease, 1000);
}
