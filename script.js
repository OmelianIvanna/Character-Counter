const input = document.getElementById("counter");
const number = document.getElementById("number");

input.addEventListener("input", function() {
number.textContent = input.value.length;});