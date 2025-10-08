const display = document.getElementById("display");

function appendToDisplay(input) {
    const lastChar = display.value.slice(-1);
    const operators = ["+", "-", "*", "/"];

    if (operators.includes(input)) {
        if (display.value === "") {
            return;
        }
        if (operators.includes(lastChar)) {
            display.value = display.value.slice(0, -1) + input;
            return;
        }
    }

    if (input === ".") {
        const keys = display.value.split(/[\+\-\*\/]/);
        const lastkey = keys[keys.length - 1];
        if (lastkey.includes(".")) {
            display.value += "0";
            return;
        }
    }
    display.value += input;
}

function calculate() {
    try {
        display.value = eval(display.value);
    } catch {
        display.value = "Error";
    }
}

function clearALL() {
    display.value = " ";
}

function deleteLast() {
    display.value = display.value.slice(0, -1); //upto 0number
    // delete 1 number at atime
}