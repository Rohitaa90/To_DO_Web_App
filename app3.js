let inp = document.querySelector("input");
let btn = document.querySelector("button");
let ul = document.querySelector("ul");
// let div = document.querySelector("div");
btn.style.cursor = "pointer";
btn.style.borderRadius = "9px";
btn.style.borderColor = "chocolate";


btn.addEventListener("click", (event)=>{
    event.preventDefault(); // Prevent form submission
    if (inp.value.trim() != ""){
        let li = document.createElement("li");
        li.innerText = inp.value;
        ul.appendChild(li);
        let DelButton = document.createElement("button");
        DelButton.innerText = "Delete";
        li.appendChild(DelButton);
        DelButton.style.cursor = "pointer";
        DelButton.style.borderRadius = "9px ";
        DelButton.style.borderColor = "chocolate";
        inp.value = "";
    }else{
        alert("Please enter a task");
    }
})



ul.addEventListener("click", (event)=>{
    
    if (event.target.tagName === "BUTTON"){
        event.target.parentNode.remove();
    }
})



