//TASK 1: Form Handling
// // Select elements
let form = document.getElementById("user-form");
let displayName = document.getElementById("display-name");
let input = document.getElementById("username-input");
// Submit event listener
form.addEventListener("submit", (e) => {
  // Prevent page reload
  e.preventDefault();
  // Get input value
  let username = input.value;
  //  Display username
  displayName.textContent = username;
});

//TASK 2:Removing Elements
// Select all delete buttons
let deleteButtons = document.querySelectorAll(".delete-btn");
// Loop through each button
deleteButtons.forEach((btn) => {
  btn.addEventListener("click", (e) => {
    // Find parent <li> and remove it
    let listItem = e.target.parentElement;
    listItem.remove();
  });
});

//TASK 3: DOM Traversal
// Select container-box and log number of children
let containerBox = document.getElementById("container-box");
console.log(containerBox.children.length);

// Select button
let colorParentBtn = document.getElementById("color-parent-btn");
colorParentBtn.addEventListener("click", (e) => {

  //  Select parent element and change background color
  let parent = e.target.parentElement;
  parent.style.backgroundColor ="lightblue";
});