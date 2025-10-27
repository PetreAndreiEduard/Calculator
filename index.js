const display = document.getElementById("display");

function appendToDisplay(input) {
    if(display.value==="Error")
        {
            display.value=""
        };

            const lastChar = display.value.slice(-1);
    const operators = ["+", "-", "*", "/"];

    if (operators.includes(lastChar) && operators.includes(input)) {
        return;
    }

    display.value+=input;
}
function calculate() {
    try{
    display.value=eval(display.value);
    } catch (error) {
        display.value="Error";
    }
}
function clearDisplay() {
    display.value="";
}