//rest parameters= (...rest) allows a function to work with variables by bundling them into an array
// spread=spreads an array into different elements
//rest=bundles separate elements into an array

function open_fridge(...foods){
    console.log(foods);
}

const food1="pizza";
const food2="biriyani";
const food3="chicken";
const food4="mutton";
const food5="fish";

open_fridge(food1, food2, food3, food4, food5);

function sum(...numbers){
    let result=0;
    for(let number of numbers){
        result+=number;
    }
    return result;
}

const inputs=sum(1,2,3,4,5,6);
console.log(inputs);