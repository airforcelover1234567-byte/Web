const Member=document.getElementById("checkbox1");
const Paytm=document.getElementById("paytm");
const Gpay=document.getElementById("Gpay");
const Phonpe=document.getElementById("Phonpe");
const Submit=document.getElementById("submit");
const Fh1=document.getElementById("myh1");
const Sh1=document.getElementById("myh12");

Submit.onclick=function(){
    if(Member.checked){
        Fh1.textContent="You are a member";
        if(Paytm.checked){
            Sh1.textContent="You can pay using paytm";
        }
        else if(Gpay.checked){
            Sh1.textContent="You can pay using Gpay";
        }
        else if(Phonpe.checked){
            Sh1.textContent="You can pay using Phonepe";
        }
    }
    else{
        Fh1.textContent="You are not a member";
    }
}