/* ================= FORTUNE GENERATOR ================= */

const fortunes = [
    "True wisdom comes not from knowledge, but from understanding.",
    "Your hard work will soon pay off.",
    "A pleasant surprise is waiting for you.",
    "Believe in yourself and all that you are.",
    "Happiness begins with gratitude.",
    "Success is built on consistency.",
    "A new opportunity will present itself soon.",
    "Patience is the key to joy.",
    "Your creativity will lead you to success.",
    "Good news will come to you by mail."
];
let currentFortuneIndex = 0;
function displayFortune() {
    currentFortuneIndex = Math.floor(Math.random() * fortunes.length);
    document.getElementById("fortune-text").innerText = fortunes[currentFortuneIndex];
}
function nextFortune() {
    currentFortuneIndex++;
    if (currentFortuneIndex >= fortunes.length) {
        currentFortuneIndex = 0; 
    }
    document.getElementById("fortune-text").innerText = fortunes[currentFortuneIndex];
}
function changeStyle(styleNumber) {
    const box = document.getElementById("fortune-box");
    const text = document.getElementById("fortune-text");
    switch (styleNumber) {
        case 1:
            text.style.color = "white";
            box.style.backgroundColor = "pink";
            box.style.borderColor = "navy";
            text.style.fontFamily = "Georgia";
            text.style.fontSize = "20px";
            break;
        case 2:
            text.style.color = "grey";
            box.style.backgroundColor = "lightyellow";
            box.style.borderColor = "orange";
            text.style.fontFamily = "Courier New";
            text.style.fontSize = "19px";
            break;
        case 3:
            text.style.color = "black";
            box.style.backgroundColor = "lightyellow";
            box.style.borderColor = "green";
            text.style.fontFamily = "Tahoma";
            text.style.fontSize = "21px";
            break;
        case 4:
            text.style.color = "navy";
            box.style.backgroundColor = "lightpink";
            box.style.borderColor = "red";
            text.style.fontFamily = "Verdana";
            text.style.fontSize = "20px";
            break;
    }
}
window.onload = displayFortune;


/* ================= STOPWATCH ================= */

let time = 0;
let timer = null;
const timeDisplay = document.getElementById('time');
const startBtn = document.getElementById('start');
const stopBtn = document.getElementById('stop');
const resetBtn = document.getElementById('reset');
const stopwatchBox = document.getElementById('stopwatch');
startBtn.addEventListener('click', () => {
    if (timer === null && time < 30) {
        timer = setInterval(() => {
            time += 3;
            if (time >= 30) {
                time = 30;
                clearInterval(timer);
                timer = null;
                stopwatchBox.classList.add('full-time');
                alert("Time's up! 30 seconds reached."); 
            }
            timeDisplay.textContent = time;
        }, 1000);
    }
});
stopBtn.addEventListener('click', () => {
    clearInterval(timer);
    timer = null;
});
resetBtn.addEventListener('click', () => {
    clearInterval(timer);
    timer = null;
    time = 0;
    timeDisplay.textContent = time;
    stopwatchBox.classList.remove('full-time');
});


/* ================= TO-DO LIST ================= */

const taskInput = document.getElementById('task-input');
const addTaskBtn = document.getElementById('add-task');
const taskList = document.getElementById('task-list');
let tasks = JSON.parse(localStorage.getItem('tasks')) || [];
function saveTasks() {
    localStorage.setItem('tasks', JSON.stringify(tasks));
}
function renderTasks() {
    taskList.innerHTML = '';
    tasks.forEach((task, index) => {
        const li = document.createElement('li');
        li.className = task.completed ? 'completed' : '';
        const checkbox = document.createElement('input');
        checkbox.type = 'checkbox';
        checkbox.checked = task.completed;
        checkbox.addEventListener('change', () => {
            tasks[index].completed = checkbox.checked;
            saveTasks();
            renderTasks();
        });
        const span = document.createElement('span');
        span.textContent = task.text;
        const deleteBtn = document.createElement('button');
        deleteBtn.textContent = 'Delete';
        deleteBtn.className = 'delete-btn';
        deleteBtn.addEventListener('click', () => {
            tasks.splice(index, 1);
            saveTasks();
            renderTasks();
        });
        li.appendChild(checkbox);
        li.appendChild(span);
        li.appendChild(deleteBtn);
        taskList.appendChild(li);
    });
}
addTaskBtn.addEventListener('click', () => {
    const taskText = taskInput.value.trim();
    if (taskText !== '') {
        tasks.push({ text: taskText, completed: false });
        saveTasks();
        renderTasks();
        taskInput.value = '';
    }
});
renderTasks();