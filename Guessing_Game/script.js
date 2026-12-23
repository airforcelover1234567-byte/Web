const input=document.getElementById("input");
const submit=document.getElementById("submit");
const lh=document.getElementById("highorlow");
const tries=document.getElementById("tries");

const random_num=Math.floor(Math.random()*100)+1;
let trials=5;
tries.textContent="You have 5 tries left"