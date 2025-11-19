const taskForm = document.querySelector<HTMLFormElement>(".form");
const formInput = document.querySelector<HTMLInputElement>(".form-input");
const taskListEl = document.querySelector<HTMLUListElement>(".list");
const taskListReset = document.querySelector<HTMLButtonElement>("#reset")!;

type Task = {
    description: string;
    isCompleted: boolean;
}

const tasks:Task[] = loadTasks();

function loadTasks(): Task[] {
   const storedTasks = localStorage.getItem("tasks");
   return storedTasks ? JSON.parse(storedTasks) : [];
}

tasks.forEach(renderTask);

taskForm?.addEventListener('submit', createTask);

taskListReset.addEventListener("click", resetTasks);

function createTask(event:SubmitEvent) {
  event.preventDefault();
  const taskDescription = formInput?.value;
  if (taskDescription) {
    // add task to list
    const task:Task = {
        description: taskDescription,
        isCompleted: true
    }
    addTask(task);

    // render tasks
    renderTask(task);

    // update local storage
    updateLocalStorage();

    formInput.value = '';
    return;
  }
  alert('Please enter a task description');
}

function resetTasks(event: MouseEvent) {
   clearLocalStorage();
   window.location.reload();
}

function addTask(task: Task): void {
     tasks.push(task);
     console.log(tasks);
}

function renderTask(task:Task): void {
   
  const taskElement = document.createElement('li');  
  taskElement.textContent = task.description;
  

  // checkbox
  const taskCheckbox = document.createElement('input');
  taskCheckbox.type = 'checkbox';
  taskCheckbox.checked = task.isCompleted;

  taskCheckbox.addEventListener("change", () => {
     task.isCompleted = !task.isCompleted;
     updateLocalStorage();
  })

  taskElement.append(taskCheckbox);
  taskListEl?.append(taskElement);
}

function updateLocalStorage(): void{
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

function clearLocalStorage(): void {
   localStorage.clear();
}