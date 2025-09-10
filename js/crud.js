import { editButton, elAddButton, elCheckboxCompleted, elInputTitle, elTextAreaDescription } from "./html-elements.js";
import { changeTodos, todos } from "./todos.js";

// Get ToDo
export function gegtTodo(id) {
    const result = todos.find((el) => {
        return el.id === id;
    })

    return result;
}

// Delete ToDo 
export function deleteTodo(id) {
    const result = todos.filter((el) => {
        return el.id != id
    });

    changeTodos(result)
}

// Add ToDo
export function addTodo(obj) {
    todos.push(obj)
    changeTodos(todos)
}

// Edit ToDo
export function editTodo(id) {
    const result = todos.find((element) => element.id == id);

    elInputTitle.value = result.title;
    elTextAreaDescription.value = result.description;
    elCheckboxCompleted.checked = result.isCompleted;

    function handler() {
        editPushTodo(result);
        editButton.removeEventListener("click", handler);
    }

    editButton.addEventListener("click", handler);
}

export function editPushTodo(obj) {
    obj.title = elInputTitle.value;
    obj.description = elTextAreaDescription.value;
    obj.isCompleted = elCheckboxCompleted.checked;

    elInputTitle.value = "";
    elTextAreaDescription.value = "";
    elCheckboxCompleted.checked = false;

    elAddButton.classList.remove("hidden");
    editButton.classList.add("hidden");

    changeTodos(todos);
}