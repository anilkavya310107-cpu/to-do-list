const ding = new Audio("ding.wav");

const input = document.getElementById("task-input");
const addBtn = document.getElementById("add-btn");
const taskList = document.getElementById("task-list");

addBtn.addEventListener("click", () => { 
    const tt = input.value.trim(); 
    if (tt === "") { 
        return;
    }

    const li = document.createElement("li"); 
    li.textContent = tt; 
 li.addEventListener('click', ()=>{
    li.classList.toggle('done');
      ding.play(); 
 });
 const  delBtn = document.createElement("button");
 delBtn.textContent = "Delete";
 delBtn.className ="delete-btn";
 delBtn.addEventListener('click', (e)=>{
    e.stopPropagation();
        li.remove();
 })
li.appendChild(delBtn); 
    taskList.appendChild(li); 

   

    input.value = ""; 
});


