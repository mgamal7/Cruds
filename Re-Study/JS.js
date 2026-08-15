// //Day One
// let age = 21;
// if (age > 20) {
// 	console.log('adult');
// } else {
// 	console.log('minor');
// }

// // ---

// for (i = 0; i < 5; i++) {
// 	console.log(i);
// }

// //---

// function add(a, b) {
// 	return a + b;
// }
// console.log(add('Er', 7));

// //---

// let fruits = ['banna', 'mango', 'apple'];
// for (i = 0; i < fruits.length; i++) {
// 	console.log(fruits[i]);
// }

// //---

// function multiply(numbers) {
// 	let result = 1;
// 	for (i = 0; i < numbers.length; i++) {
// 		result = result * numbers[i];
// 	}
// 	return result;
// }

// console.log(multiply([100, 2, 4]));

// //===

// let myNumbers = [1, 2, 3, 4, 5, 6, 7, 8];
// function sumEven(numbers) {
// 	let even = 0;
// 	for (let i = 0; i < numbers.length; i++) {
// 		if (numbers[i] % 2 === 0) {
// 			even += numbers[i];
// 		}
// 	}
// 	return even;
// }
// console.log(sumEven(myNumbers));

// let numbersBe = [1, 2, 3, 4, 5, 6, 7, 8];
// function oddNumbers(numbers) {
// 	let zero = 0;
// 	for (i = 0; i < numbers.length; i++) {
// 		if (zero[i] % 2 !== 0) {
// 			zero += numbers[i];
// 		}
// 	}
// 	return zero;
// }

// console.log(oddNumbers(numbersBe));

// //===

// let t = 0;
// while (t <= 10) {
// 	console.log(t);
// 	t++;
// }

//===

let output = document.getElementById('output');
let reset = document.getElementById('reset');
let one = document.getElementById('one');
let two = document.getElementById('two');
let three = document.getElementById('three');
let four = document.getElementById('four');
let five = document.getElementById('five');
let six = document.getElementById('six');
let seven = document.getElementById('seven');
let eight = document.getElementById('eight');
let nine = document.getElementById('nine');
let comma = document.getElementById('comma');
let zero = document.getElementById('zero');
let equal = document.getElementById('equal');

function prsOne() {
	output.innerHTML += one.innerHTML;
	// return 1;
}
function prsTwo() {
	output.innerHTML += 2;
}
function prsThree() {
	output.innerHTML += 3;
}
function prsFour() {
	output.innerHTML += 4;
}
function prsFive() {
	output.innerHTML += 5;
}
function prsSix() {
	output.innerHTML += 6;
}
function prsSeven() {
	output.innerHTML += 7;
}
function prsEight() {
	output.innerHTML += 8;
}
function prsNine() {
	output.innerHTML += 9;
}
function prsComma() {
	output.innerHTML += '.';
}
function prsZero() {
	output.innerHTML += 0;
}
function prsEqual() {
	output.innerHTML = eval(output.innerHTML);
}

//===

function prsPlus() {
	output.innerHTML += '+';
}
function prsMinus() {
	output.innerHTML += '-';
}
function prsMulti() {
	output.innerHTML += '*';
}
function prsDivided() {
	output.innerHTML += '/';
}

// ====

function prsReset() {
	output.innerHTML = ``;
}
