/*
const ageTxt = document.getElementById("age");
let age = Number(window.prompt("how old r u?"));
let message = age >= 18 ? "ur an adult" : "ur a MINOR";
ageTxt.textContent = message;
*/
const checky = document.getElementById("checkyChecky");
const ageTxt = document.getElementById("age");
const submit = document.getElementById("submit");

submit.onclick = function(){
    let isChecked = checky.checked;
    let message = isChecked ? "You can drive" : "You can NOT drive";
    ageTxt.textContent = message;  
}
