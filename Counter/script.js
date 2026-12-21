const increase=document.getElementById("increase");
const decrease=document.getElementById("decrease");
const reset=document.getElementById("reset");
const label=document.getElementById("mylabel");
num=0;

increase.onclick=function(){
    num++;
    label.textContent=`${num}`;
}
decrease.onclick=function(){
    num--;
    label.textContent=`${num}`;
}
reset.onclick=function(){
    num=0;
    label.textContent=`${num}`;
}