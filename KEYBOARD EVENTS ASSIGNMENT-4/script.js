// Wait until the page is fully loaded
document.addEventListener("DOMContentLoaded", function () {

  // ==========================
  // Task 1: Keyboard Events
  // ==========================
  const chatInput = document.getElementById("chat-input");
  const chatMessages = document.getElementById("chat-messages");

  if (chatInput && chatMessages) {
    chatInput.addEventListener("keydown", function (e) {
      if (e.key === "Enter") {
        e.preventDefault();

        if (chatInput.value.trim() !== "") {
          const li = document.createElement("li");
          li.textContent = chatInput.value;
          chatMessages.appendChild(li);
          chatInput.value = "";
        }
      }
    });
  }

  // ==========================
  // Task 2: Timers
  // ==========================
  const alertBtn = document.getElementById("alert-btn");
  const alertMsg = document.getElementById("alert-msg");

  if (alertBtn && alertMsg) {
    alertBtn.addEventListener("click", function () {
      alertMsg.style.display = "block";

      setTimeout(function () {
        alertMsg.style.display = "none";
      }, 3000);
    });
  }

  const startBtn = document.getElementById("start-btn");
  const stopBtn = document.getElementById("stop-btn");
  const counterDisplay = document.getElementById("counter-display");

  let count = 0;
  let timerId;

  if (startBtn && stopBtn && counterDisplay) {

    counterDisplay.textContent = count;

    startBtn.addEventListener("click", function () {
      clearInterval(timerId);

      timerId = setInterval(function () {
        count++;
        counterDisplay.textContent = count;
      }, 1000);
    });

    stopBtn.addEventListener("click", function () {
      clearInterval(timerId);
    });
  }

  // ==========================
  // Task 3: Local Storage
  // ==========================
  const nameInput = document.getElementById("name-input");
  const saveBtn = document.getElementById("save-btn");
  const greetingName = document.getElementById("greeting-name");

  if (nameInput && saveBtn && greetingName) {

    const savedName = localStorage.getItem("savedName");

    if (savedName) {
      greetingName.textContent = savedName;
    }

    saveBtn.addEventListener("click", function () {
      const name = nameInput.value.trim();

      localStorage.setItem("savedName", name);
      greetingName.textContent = name;
    });
  }

  // ==========================
  // Task 4: Event Delegation
  // ==========================
  const delegationList = document.getElementById("delegation-list");

  if (delegationList) {
    delegationList.addEventListener("click", function (e) {
      if (e.target.tagName === "LI") {
        e.target.classList.toggle("completed");
      }
    });
  }

});