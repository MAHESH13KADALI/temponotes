const notesContainer= document.querySelector(".notes-container");
const createBtn= document.querySelector(".btn");
let notes= document.querySelector(".input-box");

createBtn.addEventListener("click", ()=>{

let inputBox = document.createElement("p");
let img = document.createElement("img");

inputBox.className = "input-box";

inputBox.setAttribute("contenteditable", "true");



img.src = "deletebutton.png";



notesContainer.appendChild(inputBox).appendChild(img);

 })

notesContainer.addEventListener("click", function(e){



if(e.target.tagName === "IMG"){



e.target.parentElement.remove();
updateStorage();



}
else if(e.target.tagName==="p"){

    notes= document.querySelectorAll(".input-box");
   


    
}



})