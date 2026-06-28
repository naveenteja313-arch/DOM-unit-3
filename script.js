const taskInput = document.getElementById('taskInput');
const addTaskBtn = document.getElementById('addTaskBtn');
const taskList = document.getElementById('taskList');


let tasks = [];


addTaskBtn.addEventListener('click', () => {
  const taskText = taskInput.value.trim();
  if (taskText === '') return; 
  const task = { text: taskText };
  tasks.push(task);
  console.log(tasks); 
  taskInput.value = ''; 
});