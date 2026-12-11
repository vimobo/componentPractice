const { createElement } = require("react");

    
    function crearProductoCard(nombre, precio, stock, img, addStock, reduceStock) {

        let div = document.createElement("div");
        div.className = "card";

        let cardImg = document.createElement("img");
        cardImg.src = img;
        
        let cardH3 = document.createElement("h3");
        cardH3.textContent = nombre;

        let cardStock = document.createElement("p");
        cardStock.textContent = "stock: " + stock;

        let cardPrecio = document.createElement("p");
        cardPrecio.textContent = precio + "€";

        let addButton = document.createElement("button");
        addButton.addEventListener("click", addStock);
        addButton.textContent = "+";

        let reduceButton = document.createElement("button");
        reduceButton.textContent = "-";
        addButton.addEventListener("click", reduceStock);

        div.appendChild(cardImg);
        div.appendChild(cardH3);
        div.appendChild(cardStock);
        div.appendChild(cardPrecio);
        div.appendChild(addButton);
        div.appendChild(reduceButton);
    }