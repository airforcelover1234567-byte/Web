//Method Chaining-Process of calling different methods one after the other in 1 line of code

//No Method Chaining
// let username=window.prompt("Enter your name");

// username=username.trim();
// let letter=username.charAt(0);
// letter=letter.toUpperCase();

// let extrachars=username.slice(1);
// extrachars=extrachars.toLowerCase();

// console.log(letter);
// console.log(extrachars);

//Method Chaining
let username=window.prompt("Enter your name");
username=username.trim().charAt(0).toUpperCase() + username.trim().slice(1).toLowerCase();
console.log(username);