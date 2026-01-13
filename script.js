const notesList = document.getElementById("notesList");
const todoList = document.getElementById("todoList");
const reminderList = document.getElementById("reminderList");

function showSection(id) {
  document.querySelectorAll(".section").forEach(s => s.style.display="none");
  document.getElementById(id).style.display="block";
}

showSection("notes");

/* NOTES */
function addNote() {
  let text = noteText.value;
  if (!text) return;
  notesList.innerHTML += `<li>${text} <button onclick="this.parentElement.remove();saveData()">❌</button></li>`;
  noteText.value="";
  saveData();
}

/* TODO */
function addTodo() {
  let text = todoText.value;
  if (!text) return;
  todoList.innerHTML += `<li onclick="this.style.textDecoration='line-through'">${text} <button onclick="event.stopPropagation();this.parentElement.remove();saveData()">❌</button></li>`;
  todoText.value="";
  saveData();
}

/* REMINDER */
function addReminder() {
  let text = reminderText.value;
  let time = reminderTime.value;
  reminderList.innerHTML += `<li>${text} at ${time} <button onclick="this.parentElement.remove();saveData()">❌</button></li>`;

  let delay = getDelay(time);
  setTimeout(()=>{
    alarmSound.play();
    alert(text);
  }, delay);

  saveData();
}

function getDelay(time){
  let now = new Date();
  let [h,m] = time.split(":");
  let r = new Date();
  r.setHours(h,m,0);
  return r - now;
}

/* SAVE */
function saveData(){
  localStorage.setItem("notes",notesList.innerHTML);
  localStorage.setItem("todo",todoList.innerHTML);
  localStorage.setItem("rem",reminderList.innerHTML);
}

/* LOAD */
window.onload = ()=>{
  notesList.innerHTML = localStorage.getItem("notes")||"";
  todoList.innerHTML = localStorage.getItem("todo")||"";
  reminderList.innerHTML = localStorage.getItem("rem")||"";
  if(localStorage.getItem("theme")=="light") document.body.classList.add("light");
};

/* THEME */
function toggleTheme(){
  document.body.classList.toggle("light");
  localStorage.setItem("theme",document.body.classList.contains("light")?"light":"dark");
}
