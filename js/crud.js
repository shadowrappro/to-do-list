import { elAddButton, elCheckboxCompleted, elInputTitle, elTextAreaDescription } from "./html-elements.js";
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
    const result = todos.find((element) => {
        return element.id == id
    })

    elInputTitle.value = result.title;
    elTextAreaDescription.value = result.description
    elCheckboxCompleted.checked = result.isCompleted
    
    elAddButton.innerText = "Tahrirlash";
    elAddButton.classList.add("tahrirlash-tugmasi")
    const tahrirButton = document.querySelector(".tahrirlash-tugmasi")
    tahrirButton.addEventListener("click", () => {
        const title = elInputTitle.value;
        const description = elTextAreaDescription.value;
        const isCompleted = elCheckboxCompleted.checked;

        result.title = title;
        result.description = description;
        result.isCompleted = isCompleted

        elInputTitle.value = "";
        elTextAreaDescription.value = "";
        elCheckboxCompleted.checked = false;
        elAddButton.innerText = "Tasdiqlash";
        elAddButton.classList.remove("tahrirlash-tugmas")

        changeTodos(todos)
    })
}