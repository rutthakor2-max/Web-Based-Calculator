let display = document.getElementById("answerarea");

// Add value to display
function appendValue(value) {
    display.value += value;
}

// Calculate result
function calculate() {
    try {
        display.value = eval(display.value);
    } catch (e) {
        display.value = "Error";
    }
}

// Clear display
function clearDisplay() {
    display.value = "";
}