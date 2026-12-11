export function orderSummary(total, nProductos, envioGratis, onVaciarCarrito) {

    let div = document.createElement("div");
    div.className = "sumary";

    let h3 = document.createElement("h3");
    h3.textContent = "Sumary";

    let cardTotal = document.createElement("p");
    cardTotal.textContent = "Total: " + total + "€";

    let cardNProductos = document.createElement("p");
    cardNProductos.textContent = "Numero de productos: " +  nProductos;

    let cardEnvioGratis = document.createElement("p");
    cardEnvioGratis.textContent = envioGratis ? "envio gratis" : "envio NO gratis";

    let button = document.createElement("button");
    button.textContent = "Delete";

    button.addEventListener("click", (e) =>{
        e.preventDefault();
        onVaciarCarrito;
    })

    div.appendChild(h3);
    div.appendChild(cardTotal);
    div.appendChild(cardNProductos);
    div.appendChild(cardEnvioGratis);
    div.appendChild(button);

    return div;
}