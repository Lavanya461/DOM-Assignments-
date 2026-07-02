//Task 1:Select and Read
let heading=document.getElementById("main-heading");
console.log(heading.textContent);

let para=document.getElementById("sub-text");
console.log(para.textContent);

let listItems=document.querySelectorAll('#color-list li');
console.log(listItems.length);

//TASK 2: CHANGE TEXT
let id=document.getElementById("message");
id.textContent="Hello from JavaScript!";
let info=document.getElementById("info");
info.textContent="This information has been updated.";

//TASK 3: CHANGE COLORS & STYLES
let color=document.getElementById("color-box");
color.style.color="blue";
let paragraph=document.getElementById("highlight");
paragraph.style.background="yellow";
let paraa=document.getElementById("text-size");
paraa.style.fontSize="24px";
paraa.style.color="red";