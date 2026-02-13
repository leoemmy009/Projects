// let num2 = 2;

// let num1El = document.getElementById("num1-el");
// let num2El = document.getElementById("num2-el");

// function add() {
//     let sum = num1 + num2;
//     let sumEl = document.getElementById("sum-el");
//     sumEl.textContent = "Sum: " + sum;
// }

// function subtract() {
//     let difference = num1 - num2;
//     let sumEl = document.getElementById("sum-el");
//     sumEl.textContent = "Difference: " + difference;
// }

// function divide() {
//     let quotient = num1 / num2;
//     let sumEl = document.getElementById("sum-el");
//     sumEl.textContent = "Quotie: " + quotient;
// }

// function multiply() {
//     let product = num1 * num2;
//     let sumEl = document.getElementById("sum-el");  
//     sumEl.textContent = "Product: " + product;
// }

// num1El.textContent = num1;
// num2El.textContent = num2;

let homeScore = 0;
let guestScore = 0;

function add1() {
 homeScore += 1;
 document.querySelector("#home-score b").textContent = homeScore;
}

function add2() {
 homeScore += 2;
 document.querySelector("#home-score b").textContent = homeScore;
}

function add3() {
    homeScore +=3;
    document.querySelector("#home-score b").textContent = homeScore;
}

function guestAdd1() {
    guestScore +=1;
    document.querySelector("#guest-score b").textContent = guestScore;
}

function guestAdd2() {
    guestScore +=2;
    document.querySelector("#guest-score b").textContent = guestScore;
}

function guestAdd3() {
    guestScore +=3;
    document.querySelector("#guest-score b").textContent = guestScore;
}
