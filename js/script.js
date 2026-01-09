const form = document.getElementById("todoForm");
const todoInput = document.getElementById("todoInput");
const dateInput = document.getElementById("dateInput");
const list = document.getElementById("todoList");
const errorMsg = document.getElementById("errorMsg");
const filterInput = document.getElementById("filterInput");

form.addEventListener("submit", (e)=>{
    e.preventDefault();

    if(todoInput.value === "" || dateInput.value === ""){
        errorMsg.textContent = "Tugas & Tanggal harus diisi!";
        return;
    }

    errorMsg.textContent = "";

    const li = document.createElement("li");
    li.innerHTML = `
        <span>${todoInput.value} - ${dateInput.value}</span>
        <button class="delete">Delete</button>
    `;

    list.appendChild(li);

    todoInput.value = "";
    dateInput.value = "";
});

list.addEventListener("click", (e)=>{
    if(e.target.classList.contains("delete")){
        e.target.parentElement.remove();
    }
});

// Filter
filterInput.addEventListener("keyup", ()=>{
    const text = filterInput.value.toLowerCase();
    const items = document.querySelectorAll("li");

    items.forEach(item=>{
        const content = item.innerText.toLowerCase();
        item.style.display = content.includes(text) ? "flex" : "none";
    });
});
