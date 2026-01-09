// let taskInput = document.getElementById("taskInput");
// let addBtn = document.getElementById("addBtn");
// let todoList = document.getElementById("todoList");
// let doingList = document.getElementById("doingList");
// let doneList = document.getElementById("doneList");

// let tasks = [];
// let editId = null;

// addBtn.addEventListener("click", () => {
//     let text = taskInput.value.trim();
//     if (!text) return;

//     if (editId) {
//         tasks = tasks.map(task =>
//             task.id === editId ? { ...task, text } : task
//         );
//         renderTasks();
//         editId = null;
//         addBtn.textContent = "Add";
//         taskInput.value = "";
//         console.log("Task updated");
//         console.table(tasks);
//         return;
//     }

//     let newTask = {
//         id: crypto.randomUUID(),
//         text,
//         status: "todo"
//     };

//     tasks.push(newTask);
//     taskInput.value = "";
//     renderTasks();

//     console.log("Task added");
//     console.table(tasks);
// });


// function renderTasks() {

//*     todoList.innerHTML = "";
//     doingList.innerHTML = "";
//     doneList.innerHTML = "";

//     tasks.forEach(task => {
//         let li = document.createElement("li");

//         let span = document.createElement("span");
//         span.textContent = task.text;

//         let actions = document.createElement("div");
//         actions.className = "actions";

//         let editBtn = document.createElement("button");
//         editBtn.textContent = "Edit";
//         editBtn.className = "edit";

//         let deleteBtn = document.createElement("button");
//         deleteBtn.textContent = "Delete";
//         deleteBtn.className = "delete";

//         // let moveForward = document.createElement("button");
//         // moveForward.textContent = "";
//         // moveForward.className = "move";

//         // let moveBack = document.createElement("button");
//         // moveBack.textContent = "";
//         // moveBack.className = "move";

//         let optionsData = ["ToDo", "Doing", "Done"];
//         let selectList = document.createElement("select");
//         selectList.id = "todolistSelect";
//         document.getElementById("select-container").appendChild(selectList);

//         optionsData.forEach(todo => {
//             selectList.add(new Option(todo, todo.toLowerCase()));
//         });

//         editBtn.addEventListener("click", () => {
//             taskInput.value = task.text;
//             editId = task.id;
//             addBtn.textContent = "Save";
//         });

//         deleteBtn.addEventListener("click", () => {
//             tasks = tasks.filter(t => t.id !== task.id);
//             renderTasks();
//             console.log("Task deleted");
//             console.table(tasks);
//         });

//         // moveForward.addEventListener("click", () => {
//         //     if (task.status === "todo") task.status = "doing";
//         //     else if (task.status === "doing") task.status = "done";
//         //     renderTasks();
//         //     console.log(`Task moved forward: ${task.text}`);
//         //     console.table(tasks);
//         // });


//         actions.append(editBtn, deleteBtn, selectList);

//         li.append(span, actions);

//         if (task.status === "todo") todoList.appendChild(li);
//         else if (task.status === "doing") doingList.appendChild(li);
//         else if (task.status === "done") doneList.appendChild(li);
//     });
// }
//////////////////////////
//////////////////////////

// let taskInput = document.getElementById("taskInput");
// let addBtn = document.getElementById("addBtn");

// let todoList = document.getElementById("todoList");
// let doingList = document.getElementById("doingList");
// let doneList = document.getElementById("doneList");

// let tasks = [];
// let editId = null;

// addBtn.addEventListener("click", () => {
//     let text = taskInput.value.trim();
//     if (!text) return;


//     if (editId) {
//         tasks = tasks.map(task =>
//             task.id === editId ? { ...task, text } : task
//         );
//         editId = null;
//         addBtn.textContent = "Add";
//         taskInput.value = "";
//         renderTasks();
//         return;
//     }

//     tasks.push({
//         id: crypto.randomUUID(),
//         text,
//         status: "todo"
//     });

//     taskInput.value = "";
//     renderTasks();
// });

// function renderTasks() {
//*     todoList.innerHTML = "";
//     doingList.innerHTML = "";
//     doneList.innerHTML = "";

//     tasks.forEach(task => {
//         let li = document.createElement("li");

//         let span = document.createElement("span");
//         span.textContent = task.text;

//         let actions = document.createElement("div");
//         actions.className = "actions";


//         let select = document.createElement("select");

//         let options = [
//             { label: "To Do", value: "todo" },
//             { label: "Doing", value: "doing" },
//             { label: "Done", value: "done" }
//         ];

//         options.forEach(opt => {
//             let option = document.createElement("option");
//             option.value = opt.value;
//             option.textContent = opt.label;
//             if (opt.value === task.status) option.selected = true;
//             select.appendChild(option);
//         });

//         select.addEventListener("change", () => {
//             task.status = select.value;
//             renderTasks();
//         });


//         let editBtn = document.createElement("button");
//         editBtn.textContent = "Edit";
//         editBtn.className = "edit";

//         let deleteBtn = document.createElement("button");
//         deleteBtn.textContent = "Delete";
//         deleteBtn.className = "delete";

//         editBtn.addEventListener("click", () => {
//             taskInput.value = task.text;
//             editId = task.id;
//             addBtn.textContent = "Save";
//         });

//         deleteBtn.addEventListener("click", () => {
//             tasks = tasks.filter(t => t.id !== task.id);
//             renderTasks();
//         });

//         actions.append(editBtn, deleteBtn, select);
//         li.append(span, actions);

//         if (task.status === "todo") todoList.appendChild(li);
//         else if (task.status === "doing") doingList.appendChild(li);
//         else doneList.appendChild(li);
//     });
// }
//////////////////////////
//////////////////////////

let taskInput = document.getElementById("taskInput")
let addBtn = document.getElementById("addBtn")
let todoList = document.getElementById("todoList")
let doingList = document.getElementById("doingList")
let doneList = document.getElementById("doneList")

let tasks = []
let editId = null

addBtn.addEventListener("click", () => {
  let text = taskInput.value.trim()
  if (!text) return

  if (editId) {
    tasks = tasks.map(t =>
      t.id === editId ? { ...t, text } : t
    )
    editId = null
    addBtn.textContent = "Add"
    taskInput.value = ""
    renderTasks()
    return
  }

  tasks.push({
    id: crypto.randomUUID(),
    text,
    status: "todo"
  })

  taskInput.value = ""
  renderTasks()
})

function renderTasks() {
  todoList.innerHTML = ""
  doingList.innerHTML = ""
  doneList.innerHTML = ""

  tasks.forEach(task => {
    let li = document.createElement("li")
    li.draggable = true
    li.dataset.id = task.id

    let span = document.createElement("span")
    span.textContent = task.text

    let actions = document.createElement("div")
    actions.className = "actions"

    let editBtn = document.createElement("button")
    editBtn.textContent = "Edit"
    editBtn.className = "edit"

    let deleteBtn = document.createElement("button")
    deleteBtn.textContent = "Delete"
    deleteBtn.className = "delete"

    li.addEventListener("dragstart", e => {
      e.dataTransfer.setData("text/plain", task.id)
      e.dataTransfer.effectAllowed = "move"
    })

    editBtn.addEventListener("click", () => {
      taskInput.value = task.text
      editId = task.id
      addBtn.textContent = "Save"
    })

    deleteBtn.addEventListener("click", () => {
      tasks = tasks.filter(t => t.id !== task.id)
      renderTasks()
    })

    actions.append(editBtn, deleteBtn)
    li.append(span, actions)

    if (task.status === "todo") todoList.appendChild(li)
    else if (task.status === "doing") doingList.appendChild(li)
    else doneList.appendChild(li)
  })
}

function enableDrop(list, status) {
  list.addEventListener("dragenter", e => e.preventDefault())
  list.addEventListener("dragover", e => {
    e.preventDefault()
    e.dataTransfer.dropEffect = "move"
  })
  list.addEventListener("drop", e => {
    e.preventDefault()
    let id = e.dataTransfer.getData("text/plain")
    let task = tasks.find(t => t.id === id)
    if (task) {
      task.status = status
      renderTasks()
    }
  })
}

enableDrop(todoList, "todo")
enableDrop(doingList, "doing")
enableDrop(doneList, "done")
