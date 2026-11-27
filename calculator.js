
let display = document.querySelector("input");
let buttons = document.querySelectorAll("button");

buttons.forEach(function(button){
    button.addEventListener("click", function(){
        let value = button.textContent;
    if(value == "AC"){
        display.value="";
    }
    else if(value=="DEL"){
        display.value = display.value.slice(0, -1);
    }
    else if(value === "="){
        try{
            display.value = eval(display.value);
        }catch{
            display.value = "Error";
        }
    }
    else{
        display.value+=button.textContent;
    }
    });


});