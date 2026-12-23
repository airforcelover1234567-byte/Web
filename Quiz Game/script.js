const title=document.getElementById("asker");
const button1=document.getElementById("button1");
const button2=document.getElementById("button2");
const button3=document.getElementById("button3");
const button4=document.getElementById("button4");

button1.onclick=function(){
    title.textContent="What is the fastest Animal on Earth";
    button3.textContent="Cheetah";
    button3.style.display="inline";
    button4.textContent="Lion"
    button4.style.display="inline";
    button1.textContent="Tiger";
    button2.textContent="Leopard";
}