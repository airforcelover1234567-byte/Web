const input=document.getElementById("input");
const submit=document.getElementById("submit");
const button1=document.getElementById("button1");
const button2=document.getElementById("button2");
const button3=document.getElementById("button3");
const button4=document.getElementById("button4");
const button5=document.getElementById("button5");
const last=document.getElementById("last");

let weight;

submit.onclick=function(){
    weight=input.value;
    if(weight===""){
        last.textContent="PLease enter weight first";
    }
    else{
        
    }
}