// spread-operator=Helps to unpack the elements of an array

let numbers=[1,2,3,4,5];
let maximum=Math.max(...numbers);
let minimum=Math.min(...numbers);

console.log(numbers);
console.log(maximum);
console.log(minimum);

let name="Rounak Roy";
let letters=[...name];
console.log(letters);