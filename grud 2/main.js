const name = document.getElementById("name");
const btn = document.getElementById("btn");
const container = document.querySelector(".container");

btn.addEventListener("click", () => {
    let obj = {
        name: name.value,
        id: Date.now(),
    };

    let data = JSON.parse(localStorage.getItem("contact")) || [];
    data.push(obj);
    localStorage.setItem("contact", JSON.stringify(data));

    name.value = "";
    readProduct();
});

function readProduct() {
    container.innerHTML = "";
    let data = JSON.parse(localStorage.getItem("contact")) || [];
    data.forEach((element) => {
        const h1 = document.createElement("h1");
        const div = document.createElement("div");
        const deleteBtn = document.createElement("button");
        const editBtn = document.createElement("button");
        h1.innerText = element.name;
        deleteBtn.innerText = "delete";
        editBtn.innerText = "edit";
        div.append(h1, deleteBtn, editBtn);
        container.append(div);

        deleteBtn.addEventListener("click",() => {
            deleeteProduct(id);
        });

        
        });
        }

        

    ;


function deleeteProduct(id) {
    let data = JSON.parse(localStorage.getItem("contact")) || [];
    data = data.filter((el) => el.id !== id);
    localStorage.setItem("contact", JSON.stringify(data));
    readProduct();
}


readProduct();