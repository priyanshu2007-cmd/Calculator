const display = document.getElementById('display');

function append(value) {
  if (display.textContent === '0') {
    display.textContent = value;
  } else {
    display.textContent += value;
  }
}

function clearDisplay() {
  display.textContent = '0';
}

function calculate() {
  try {
    display.textContent = eval(display.textContent.replace('÷', '/').replace('×', '*'));
  } catch (e) {
    display.textContent = 'Error';
  }
}
 