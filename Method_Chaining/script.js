//Method Chaining-Process of calling different methods one after the other in 1 line of code

//No method chaining
let username=window.prompt("Enter your name");
username=username.trim();
let letter=username.charAt(0);
letter=letter.toUpperCase();

let extrachars=username.slice(1);
extrachars=extrachars.toLowerCase();

console.log(letter);
console.log(extrachars);