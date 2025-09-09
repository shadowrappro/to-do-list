import { addTodo } from "./crud.js";
import { elAddButton, elCheckboxCompleted, elInputTitle, elTextAreaDescription } from "./html-elements.js";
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