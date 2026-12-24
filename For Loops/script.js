const input=document.getElementById("input");
const submit=document.getElementById("submit");

submit.onclick=function(){
    let num=Number(input.value);
    for(let i=0;i<=num;i++){
        for(let j=0;j<=i;j++){
            console.log(j)
        }
    }
}