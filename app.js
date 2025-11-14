/* ============================
    FORM VALIDATION
============================ */
document.getElementById("contactForm").addEventListener("submit", function(event) {
  event.preventDefault();

  let name = document.getElementById("name").value.trim();
  let email = document.getElementById("email").value.trim();
  let message = document.getElementById("message").value.trim();
  let msgBox = document.getElementById("formMsg");

  let emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;

  if (name === "" || email === "" || message === "") {
    msgBox.textContent = "All fields are required!";
    msgBox.style.color = "red";
    return;
  }

  if (!email.match(emailPattern)) {
    msgBox.textContent = "Enter a valid email!";
    msgBox.style.color = "red";
    return;
  }

  msgBox.style.color = "green";
  msgBox.textContent = "Form submitted successfully!";
});

/* ============================
    TO-DO LIST FUNCTIONALITY
============================ */
function addTask() {
  let taskText = document.getElementById("todoInput").value.trim();

  if (taskText === "") return;

  let li = document.createElement("li");
  li.innerHTML = `${taskText} <button onclick="removeTask(this)">Delete</button>`;

  document.getElementById("todoList").appendChild(li);
  document.getElementById("todoInput").value = "";
}

function removeTask(btn) {
  btn.parentElement.remove();
}
