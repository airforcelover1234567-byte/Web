const input=document.getElementById("input");
const submit=document.getElementById("submit");
const lh=document.getElementById("highorlow");
const tries=document.getElementById("tries");

const random_num=Math.floor(Math.random()*100)+1;
let trials=5;
tries.textContent=`You have ${trials} tries left`;
submit.onclick=function(){
    guess=input.value;
    if(guess>random_num){
        trials--;
        lh.textContent="Lower";
        tries.textContent=`You have ${trials} tries left`;
        console.log(trials);
    }
    else if(guess<random_num){
        trials--;
        lh.textContent="Higher";
        tries.textContent=`You have ${trials} tries left`;
        console.log(trials);
    }
    else{
        lh.textContent="You have won";
    }
}