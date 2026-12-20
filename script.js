const taskForm = document.getElementById("taskForm");
const taskInput = document.getElementById("taskInput");
const taskList = document.getElementById("taskList");
const progress = document.getElementById("progress");

let completedTasks = 0;

taskForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const taskName = taskInput.value.trim();

    if (taskName === "") {
        alert("Please enter a study task!");
        return;
    }

    const li = document.createElement("li");

    li.innerHTML = `
        <span>${taskName}</span>
        <button type="button">Mark Done</button>
    `;

    const button = li.querySelector("button");

    button.addEventListener("click", function() {
        li.querySelector("span").style.textDecoration = "line-through";
        button.textContent = "Completed";
        button.disabled = true;

        completedTasks++;

        progress.textContent = "Completed Tasks: " + completedTasks;
    });

    taskList.appendChild(li);

    taskInput.value = "";
});

console.log("StudyMate JavaScript loaded!");
alert("JavaScript is working!");
const contactForm = document.getElementById("contactForm");

contactForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const name = document.getElementById("contactName").value;
    const response = document.getElementById("contactResponse");

    response.textContent =
        "Thank you, " + name + "! Your message has been received.";

    response.style.color = "green";

    contactForm.reset();
});
const subjectSearch = document.getElementById("subjectSearch");
const subjectCards = document.querySelectorAll(".subject-card");

subjectSearch.addEventListener("input", function() {

    const searchText = subjectSearch.value.toLowerCase();

    subjectCards.forEach(function(card) {

        const subjectName = card.textContent.toLowerCase();

        if (subjectName.includes(searchText)) {
            card.style.display = "block";
        } else {
            card.style.display = "none";
        }

    });

});