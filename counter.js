                            //  --> COUNTER <-- 


let initial = document.querySelector("#initial")
let step = document.querySelector("#step");
let set = document.querySelector(".set");

let increase = document.querySelector(".increase");
let decrease = document.querySelector(".decrease");
let reset = document.querySelector(".reset");


let h2 = document.querySelector("#count");
let count = 0;
let stepCount = 0;

let color = function(){
    if(count < 0){
        h2.style.color = "red"
    } else if (count > 0){
        h2.style.color = "green"
    } else {
        h2.style.color = "black"
    }
};

initial.addEventListener("input", function(dets){
    
    if(dets.target.valueAsNumber >= 100){
        alert("Enter Number Btween 100 to -100");
    }else if (dets.target.valueAsNumber <= -100){
        alert("Enter Number Btween 100 to -100")
    } else{
       count = dets.target.valueAsNumber;   
    };
    
});

set.addEventListener("click", function(){
    h2.textContent = count;
    color();
    initial.value = "";
});


step.addEventListener("input", function(val){
    stepCount = val.target.valueAsNumber;
});


increase.addEventListener("click", function(){
    // count = count + stepCount;
    count = count + (stepCount || 1);
    h2.textContent = count;
    color();
});

decrease.addEventListener("click", function(){
    count = count - (stepCount || 1);
    h2.textContent = count;
    color();
});

reset.addEventListener("click", function(){
    count = 0;
    initial.value = "";
    step.value  = 0;
    stepCount = 0;
    h2.textContent = 0;
    color();
});