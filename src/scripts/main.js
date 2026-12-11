import { crearProductCard } from "./components/ProductCard.js";
import { orderSummary } from "./components/OrderSumary.js";


const productos = [
    { id: 1, nombre: "Teclado Mecánico RGB", precio: 65, stock: 4 },
    { id: 2, nombre: "Ratón Inalámbrico Pro", precio: 45, stock: 2 },
    { id: 3, nombre: "Alfombrilla XL", precio: 18, stock: 10 }
];

// Ejemplo de estado de cantidades seleccionadas: { [idProducto]: cantidad }
let seleccion = {
    1: 5,
    2: 2,
    3: 7
};

const importes = document.getElementById("importes");

for (const data of productos)
{
    const card = crearProductCard(
        data.nombre, data.precio, data.stock, data.img || "",
        () => data.stock++,
        () => data.stock = Math.max(0, data.stock - 1)
    );

    document.getElementById("cards-container").appendChild(card);

    card.addEventListener("click", event => {
        event.preventDefault();
        
        const buyingAmount = seleccion[data.id];

        if (!buyingAmount)
            return;

        const summary = orderSummary(
            data.precio * buyingAmount,
            buyingAmount,
            () => {
                while (importes.lastChild)
                    importes.lastChild.remove();
            }
        );
        importes.appendChild(summary);
    })
}