const input=document.getElementById("input");
const submit=document.getElementById("submit");
const button1=document.getElementById("button1");
const button2=document.getElementById("button2");
const button3=document.getElementById("button3");
const button4=document.getElementById("button4");
const button5=document.getElementById("button5");
const last=document.getElementById("last");

let weight;

function kg(weight){
    last.textContent=`${weight} kg`;
}

submit.onclick=function(){
    weight=Number(input.value);
    if(weight<=0){
        last.textContent="Weight cannot be less than or equal to 0";
    }
}
button1.onclick=kg(weight)