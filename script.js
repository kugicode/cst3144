const x = document.getElementById('x-input');
const y = document.getElementById('y-input');
const output = document.getElementById('result');

function calc(xValue, yValue){
xValue = x.value;
yValue = y.value

const valx = parseInt(xValue) || 0; // defualt 0
const valy = parseInt(yValue) || 0; // defualt 0
const final = valx + valy;
console.log(final)
output.textContent = final; 
}

calc(); 