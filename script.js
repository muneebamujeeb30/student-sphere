/* TASK SYSTEM */

function addTask(){

let input =
document.getElementById("taskInput");

if(input.value === ""){
alert("Please enter task");
return;
}

let li =
document.createElement("li");

li.innerHTML = `
${input.value}
<button onclick="deleteTask(this)">
Delete
</button>
`;

document
.getElementById("taskList")
.appendChild(li);

saveTasks();

input.value = "";
}

/* DELETE TASK */

function deleteTask(button){

button.parentElement.remove();

saveTasks();
}

/* SAVE TASKS */

function saveTasks(){

localStorage.setItem(
"tasks",
document.getElementById("taskList").innerHTML
);
}

/* LOAD SAVED DATA */

window.onload = function(){

if(document.getElementById("taskList")){

document.getElementById("taskList").innerHTML =
localStorage.getItem("tasks") || "";
}

if(document.getElementById("notesArea")){

document.getElementById("notesArea").value =
localStorage.getItem("notes") || "";
}
}

/* NOTES */

function saveNotes(){

let notes =
document.getElementById("notesArea").value;

localStorage.setItem("notes",notes);

alert("Notes Saved Successfully");
}

/* GPA CALCULATOR */

function calculateGPA(){

let s1 =
parseFloat(document.getElementById("sub1").value) || 0;

let s2 =
parseFloat(document.getElementById("sub2").value) || 0;

let s3 =
parseFloat(document.getElementById("sub3").value) || 0;

let s4 =
parseFloat(document.getElementById("sub4").value) || 0;

let total =
(s1+s2+s3+s4)/4;

document.getElementById("gpaResult").innerHTML =
"Your GPA: " + total.toFixed(2);
}

/* TIMER */

let timer;
let minutes = 25;
let seconds = 0;

function updateTimer(){

let display =
document.getElementById("timerDisplay");

let min =
minutes < 10 ? "0"+minutes : minutes;

let sec =
seconds < 10 ? "0"+seconds : seconds;

if(display){

display.innerHTML = `${min}:${sec}`;
}
}

function startTimer(){

clearInterval(timer);

timer = setInterval(()=>{

if(seconds === 0){

if(minutes === 0){

clearInterval(timer);

alert("Session Completed!");

return;
}

minutes--;
seconds = 59;

}else{
seconds--;
}

updateTimer();

},1000);
}

function pauseTimer(){

clearInterval(timer);
}

function resetTimer(){

clearInterval(timer);

minutes = 25;
seconds = 0;

updateTimer();
}

/* DARK MODE */

const darkBtn =
document.getElementById("darkBtn");

if(darkBtn){

darkBtn.addEventListener("click",()=>{

document.body.classList.toggle("dark-mode");

});
}