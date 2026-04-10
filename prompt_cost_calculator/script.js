function calc(){
let input=parseFloat(document.getElementById('a').value)||0;
let output=parseFloat(document.getElementById('b').value)||0;
let price=parseFloat(document.getElementById('c').value)||0;

let cost = (input + output) * price;

let level = cost < 10 ? "Low AI cost ✅" :
            cost < 100 ? "Moderate cost ⚖️" :
            "High AI cost ⚠️";

let insights = "";
if(input > output*2) insights += "High input tokens. Optimize prompts.<br>";
if(output > input) insights += "High output tokens. Limit response size.<br>";
if(price > 0.01) insights += "Expensive model. Consider cheaper LLM.<br>";

document.getElementById('result').innerHTML =
"Total Cost: $" + cost.toFixed(2) + "<br><br>" +
level + "<br><br>" + insights;
}
