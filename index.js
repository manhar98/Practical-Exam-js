let products = JSON.parse(localStorage.getItem("products")) || [];

let editId = null;

function saveData(){
    localStorage.setItem("products", JSON.stringify(products));
}

function addProduct(){

    let title = document.getElementById("title").value;
    let price = document.getElementById("price").value;
    let image = document.getElementById("image").value;
    let category = document.getElementById("category").value;

    if(title === "" || price === ""){
        alert("Title and Price Required");
        return;
    }

    if(editId){

        products = products.map(product=>{
            if(product.id === editId){
                return {
                    ...product,
                    title,
                    price:Number(price),
                    image,
                    category
                };
            }
            return product;
        });

        editId = null;

    }else{

        let product = {
            id: Date.now(),
            title,
            price:Number(price),
            image,
            category
        };

        products.push(product);
    }

    saveData();
    displayProducts();
    clearForm();
}

function displayProducts(data = products){

    let productList = document.getElementById("productList");

    productList.innerHTML = "";

    data.forEach(product=>{

        productList.innerHTML += `
        <div class="card">

            <img src="${product.image}" alt="">

            <div class="card-body">

                <h3>${product.title}</h3>

                <p>₹ ${product.price}</p>

                <p>${product.category}</p>

                <button class="btn edit"
                onclick="editProduct(${product.id})">
                Edit
                </button>

                <button class="btn delete"
                onclick="deleteProduct(${product.id})">
                Delete
                </button>

            </div>

        </div>
        `;
    });
}

function deleteProduct(id){

    products = products.filter(product=>product.id !== id);

    saveData();

    displayProducts();
}

function editProduct(id){

    let product = products.find(product=>product.id === id);

    document.getElementById("title").value = product.title;
    document.getElementById("price").value = product.price;
    document.getElementById("image").value = product.image;
    document.getElementById("category").value = product.category;

    editId = id;
}

function clearForm(){

    document.getElementById("title").value = "";
    document.getElementById("price").value = "";
    document.getElementById("image").value = "";
    document.getElementById("category").value = "";
}

document.getElementById("search").addEventListener("input", function(){

    let value = this.value.toLowerCase();

    let filtered = products.filter(product =>
        product.title.toLowerCase().includes(value)
    );

    displayProducts(filtered);
});

document.getElementById("filter").addEventListener("change", function(){

    let category = this.value;

    if(category === ""){
        displayProducts(products);
        return;
    }

    let filtered = products.filter(product =>
        product.category === category
    );

    displayProducts(filtered);
});

document.getElementById("sort").addEventListener("change", function(){

    let value = this.value;

    let sorted = [...products];

    if(value === "low"){
        sorted.sort((a,b)=>a.price-b.price);
    }

    if(value === "high"){
        sorted.sort((a,b)=>b.price-a.price);
    }

    displayProducts(sorted);
});

displayProducts();