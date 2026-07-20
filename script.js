let display = document.getElementById("display");

function append(value){

    display.value += value;
}

function clearDisplay(){

    display.value = "";
}

function deleteLast(){

    display.value = display.value.slice(0,-1);
}

function calculate(){

    try{

        display.value = eval(display.value);

    }

    catch{

        display.value = "Error";
    }
}

document.addEventListener("keydown",(event)=>{

    const key = event.key;

    if((key>='0' && key<='9') ||
        ['+','-','*','/','.','%','(',')'].includes(key))
    {
        display.value += key;
    }

    else if(key==="Enter"){

        calculate();
    }

    else if(key==="Backspace"){

        deleteLast();
    }

    else if(key==="Escape"){

        clearDisplay();
    }
});