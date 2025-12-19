const name = document.getElementById("name")
const price = document.getElementById("price")
const img = document.getElementById("img")
const btn = document.getElementById("btn")
const container = document.querySelector(".container");

btn.addEventListener("click",()=>{
    let obj = {
        name: name.value,
        price: price.value,
        img: img.value,
    };
    let data = JSON.parse(localStorage.getItem("contact"))|| [];
    data.push(obj)
    localStorage.setItem("contact",JSON.stringify(((data))));
    name.value = "";
    img.value = "";
    price.value = "";
    });

    //! read

    function readProduct() {
        let data = JSON.parse(localStorage.getItem("contact")) || [];
        data.forEach((el) => {
            // console.log(el.name,el.price, el.img);
            let name1 = document.createElement("h1");
            let price1 = document.createElement("h1");
            let img1 = document.createElement("img");
            let delelit = document.createElement("button");
            let div = document.createElement("div");

            name1.textContent = el.name;
            price1.textContent = el.price;
            img1.src = el.img;
            delelit.innerText = "delete";

            img1.style.width = "150px";

            div.style.width = "200px";
            div.style.height = "300px";
            div.style.background = "aqua";
            div.style.borderRadius = "20px";
            div.style,textAlign = "center";
            div.style.paddingTop = "5px";





            div.append(name1, price, img1, delelit);
            container.append(div);




            
        });
    }
    readProduct();


