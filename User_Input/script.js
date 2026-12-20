//Easy Way-Window Prompt
//Pro Way-Buttons and Submit

// let food_name=window.prompt("Enter the name of your favourite food");
// console.log(`Your favourite food is ${food_name}`);

let user_input;
document.getElementById("mysubmit").onclick=function(){
    user_input=document.getElementById("myinput").value;
    console.log(`Your favourite food is ${user_input}`)
}