const btnElement = document.querySelector(".btn");
const inputFieldEle = document.querySelector("#input-field");
const taskElements = document.querySelector(".list-item");

btnElement.addEventListener('click', () => {
    if (inputFieldEle.value === "") {
        window.alert("Please enter your task first");
    }
    else {
        let listitem = document.createElement('li');
        listitem.textContent = inputFieldEle.value;
        taskElements.appendChild(listitem);

        let spanEle = document.createElement("span");
        spanEle.textContent = "\u00d7";

        listitem.appendChild(spanEle);
    }
    inputFieldEle.value = "";
});

