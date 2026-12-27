const mscore=document.getElementById("mscore");
const cscore=document.getElementById("cscore");
let my_score=0;
let cpu_score=0;

const selection=document.getElementById("picking");
const last=document.getElementById("last");

const button1=document.getElementById("button1");
const button2=document.getElementById("button2");
const button3=document.getElementById("button3");
const startbutton=document.getElementById("startbutton");
let detection=0;

const cpu_choice=Math.floor(Math.random()*3)+1;

function winlose(choice,cpu_choice){
    switch (choice){
        case 1:
            s
    }
}

startbutton.onclick=function(){
    selection.textContent="Pick the action you want to play";

    button1.onclick=function(){
        selection.textContent="You have played rock";
        detection=1;
    }
    button2.onclick=function(){
        selection.textContent="You have played paper";
        detection=2;
    }
    button3.onclick=function(){
        selection.textContent="You have played scissors";
        detection=3;
    }

    let i=3;
    last.textContent=i;
    const timer=setInterval(function(){
        i--;
        if(detection==0){
            last.textContent="You have not chosen anything";
        }
        if(i>=0){
            last.textContent=i;
        }
        else{
            clearInterval(timer);
        }
    },1000);
}