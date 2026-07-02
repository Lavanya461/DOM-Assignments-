//TASK 1: Event listeners & class manipulation
let themeBtn=document.getElementById("theme-btn");
let body=document.body;
themeBtn.addEventListener("click",()=>{
    body.classList.toggle("dark-mode");
})
let hoverBox=document.getElementById("hover-box");
hoverBox.addEventListener("mouseenter", () => {
  hoverBox.classList.add("highlight");
});

hoverBox.addEventListener("mouseleave", () => {
  hoverBox.classList.remove("highlight");
});

//TASK2: Modifying Attributes
// Swap image source and alt text
let swapBtn = document.getElementById("swap-btn");
let profilePic = document.getElementById("profile-pic");
swapBtn.addEventListener("click", () => {
  profilePic.setAttribute(
    "src",
    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTvs7QLj_RxvOKWm5IAFu7Mca5lOW5zF9a_JL2qI8r6xA&s=10"
  );
  profilePic.setAttribute("alt", "New Profile Image");
});

// Disable button after click
let disableBtn = document.getElementById("disable-btn");

disableBtn.addEventListener("click", () => {
  disableBtn.setAttribute("disabled", true);
});
//TASK 3:Creating and Appending Elements
// Select elements
let itemList = document.getElementById("item-list");
let addItemBtn = document.getElementById("add-item-btn");
addItemBtn.addEventListener("click", () => {
  // Create new li element
  let newItem = document.createElement("li");
  newItem.textContent = "New dynamically added item";
  // Append to ul
  itemList.appendChild(newItem);
});