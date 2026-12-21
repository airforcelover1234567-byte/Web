const Member=document.getElementById("checkbox1");
const Paytm=document.getElementById("paytm");
const Gpay=document.getElementById("Gpay");
const Phonpe=document.getElementById("Phonpe");
const Submit=document.getElementById("submit");
const Fh1=document.getElementById("myh1");
const Sh1=document.getElementById("myh12");

Submit.onlick=function(){
    if(Member.checked){
        Fh1.textContent="You are a member";
    }else{
        Fh1.textContent="You are not a member";
    }
}