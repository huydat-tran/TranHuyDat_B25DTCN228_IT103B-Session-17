let todos = [
  { id: 1, task: "Mua bánh chưng", done: false },
  { id: 2, task: "Dọn nhà đón Tết", done: false },
  { id: 3, task: "Gói bánh chưng", done: false },
  { id: 4, task: "Trang trí nhà cửa", done: false },
];

const todoList = document.querySelector("#todoList");
const todoInput = document.querySelector("#todoInput");
const errorInput = document.querySelector("#error-input");
const btnAdd = document.querySelector("#btnAdd");

const renderList = (todos) => {
  const html = todos
    .map((to) => {
      return `
<li data-id="${to.id}" 
class="list-group-item d-flex justify-content-between align-items-center ${to.done ? "text-decoration-line-through text-success" : ""}">

<div>
<span class="task-text">🌸 ${to.task}</span>

<span class="badge ${to.done ? "bg-success" : "bg-secondary"}">
${to.done ? "✓ Đã làm" : "Chưa làm"}
</span>
</div>
<div>

<button class="btn btn-sm btn-outline-danger btn-delete">
X
</button>
<button class="btn btn-sm btn-outline-primary btn-edit">✏️</button>
</div>

</li>
`;
    })
    .join("");

  todoList.innerHTML = html;
};

const storage = () => {
  const data = localStorage.getItem("myTodos");

  if (!data) {
    localStorage.setItem("myTodos", JSON.stringify(todos));
  } else {
    todos = JSON.parse(data);
  }

  renderList(todos);
};

storage();

todoList.addEventListener("click", (e) => {
  if (e.target.closest("input")) return;
  const li = e.target.closest("li");
  if (!li) return;
  if (li.querySelector(".edit-input")) return;

  const id = +li.dataset.id;

  if (e.target.closest(".btn-edit")) {
    if (li.querySelector("input")) return;
    const todo = todos.find((t) => t.id === id);
    const span = li.querySelector(".task-text");

    span.innerHTML = `
  <input type="text" class="form-control form-control-sm edit-input" value="${todo.task}">
  `;

    const input = span.querySelector("input");
    input.focus();
    input.select();

    input.addEventListener("keydown", (e) => {
      if (e.key === "Enter") {
        const value = input.value.trim();
        if (!value) return;
        todo.task = value;
        localStorage.setItem("myTodos", JSON.stringify(todos));
        renderList(todos);
      }
      if (e.key === "Escape") {
        renderList(todos);
      }
    });
    return;
  }

  if (e.target.closest(".btn-delete")) {
    if (!confirm("Xóa?")) return;

    todos = todos.filter((t) => t.id !== id);
    localStorage.setItem("myTodos", JSON.stringify(todos));
    renderList(todos);
    return;
  }

  const todo = todos.find((t) => t.id === id);

  todo.done = !todo.done;

  localStorage.setItem("myTodos", JSON.stringify(todos));

  renderList(todos);
});

const addTask = () => {
  const task = todoInput.value.trim();

  if (!task) {
    errorInput.textContent = "Không được để trống";
    return;
  }
  errorInput.textContent = "";
  const newTodo = {
    id: Date.now(),
    task: task,
    done: false,
  };
  todos.unshift(newTodo);
  localStorage.setItem("myTodos", JSON.stringify(todos));
  renderList(todos);

  todoInput.value = "";
};

btnAdd.addEventListener("click", addTask);
todoInput.addEventListener("keypress", (e) => {
  if (e.key === "Enter") {
    addTask();
  }
});
