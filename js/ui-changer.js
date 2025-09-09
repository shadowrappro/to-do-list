import { deleteTodo, editTodo } from "./crud.js";
import { elCardTemplate, elTodosContainer } from "./html-elements.js";

export function uiChangerTodos(todos) {
    elTodosContainer.innerHTML = "";
    todos.forEach(element => {
        const clone = elCardTemplate.cloneNode(true).content;
        const elTitle = clone.querySelector("h5");
        const elDescription = clone.querySelector("p");
        const elCompleted = clone.querySelector("span");
        const elDeleteButton = clone.querySelector(".delete-btn");
        const elEditButton = clone.querySelector(".edit-btn");

        elTitle.innerText = element.title;
        elDescription.innerText = element.description;
        elCompleted.innerText = element.isCompleted ? '✅' : '❌';
        elDeleteButton.id = element.id;
        elEditButton.id = element.id;

        elTodosContainer.addEventListener("click", (evt) => {
            if (evt.target.innerText === "Delete") {
                deleteTodo(evt.target.id)
            }

            if (evt.target.innerText === "Edit") {
                editTodo(evt.target.id)
            }
        })

        elTodosContainer.append(clone)
    });
}