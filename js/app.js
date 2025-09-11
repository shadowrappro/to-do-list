import { addTodo, deleteTodo, editTodo } from "./crud.js";
import { body, darkButton, editButton, elAddButton, elCheckboxCompleted, elInputTitle, elTextAreaDescription, elTodosContainer } from "./html-elements.js";
import { todos } from "./todos.js";
import { uiChangerTodos } from "./ui-changer.js";

uiChangerTodos(todos)

elAddButton.addEventListener("click",() => {
    const title = elInputTitle.value
    const description = elTextAreaDescription.value
    const isCompleted = elCheckboxCompleted.checked
    const id = window.crypto.randomUUID()

    const result = {
        title, description, isCompleted, id
    }; 

    elInputTitle.value = "";
    elTextAreaDescription.value = "";
    elCheckboxCompleted.checked = false;

    addTodo(result);
})

elTodosContainer.addEventListener("click", (evt) => {
    if (evt.target.innerText === "Delete") {
        deleteTodo(evt.target.id)
    }
    
    if (evt.target.innerText === "Edit") {
        elAddButton.classList.add("hidden")
        editButton.classList.remove("hidden")
        editTodo(evt.target.id)
    }
})

darkButton.addEventListener("click", () => {
    if (body.classList.contains("dark")) {
        body.classList.remove("dark");
        localStorage.setItem("theme", "light");
    } else {
        body.classList.add("dark");
        localStorage.setItem("theme", "dark");
    }
});

if (localStorage.getItem("theme") === "dark") {
    body.classList.add("dark");
}