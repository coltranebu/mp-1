let output=document.getElementById("calc-output");
let num1=document.getElementById("first-number");
let num2=document.getElementById("second-number");

function addition(){
    output.innerHTML=String(Number(num1.value) + Number(num2.value));
    isPos();
}

function subtraction(){
    output.innerHTML=String(Number(num1.value) - Number(num2.value));
    isPos();
}

function multiplication(){
    output.innerHTML=String(Number(num1.value) * Number(num2.value));
    isPos();
}

function division(){
    output.innerHTML=String(Number(num1.value) / Number(num2.value));
    isPos();
}

function exponentiation(){
    let exp = 1;
    if (num2.value>0) {
        for(let i=0; i<num2.value; i++){
            exp *= num1.value;
        }
    } else if (num2.value<0) {
        for(let i=0; i>num2.value; i--){
            exp /= num1.value;
        }
    }
    output.innerHTML=String(exp);
    isPos();
}

function clearing(){
    output.innerHTML=String(output.InnerHTML="&nbsp;");
    num1.innerHTML=String(num1.value="");
    num2.innerHTML=String(num2.value="");
}

function isPos(){
    if (output.innerHTML < 0) {
        output.style.color="darkred";
    } else {
        output.style.color="black";
    }
}