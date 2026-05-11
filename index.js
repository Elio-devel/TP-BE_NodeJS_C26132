// Mensaje de bienvenida
console.log("--- TechLab: Sistema de Gestión de Productos ---");

const url_API = "https://fakestoreapi.com";
const argumentos = process.argv.slice(2);

async function programa_principal(args = []) {
    const [metodo, recurso, cantidad] = args;

    if (!metodo || !recurso) {
        console.log("Error: Faltan argumentos. Uso: GET products [cantidad]");
        return;
    }

    // Normalizamos el método a mayúsculas
    const action = metodo.toUpperCase();

    switch (action) {
        // ... dentro del switch(action) ...

        case "GET":
            try {
                if (recurso && recurso.includes("products/")) {
                    const id = recurso.split("/")[1];
                    const response = await fetch(`${url_API}/products/${id}`);
                    const data = await response.json();

                    if (!data || Object.keys(data).length === 0) throw new Error("Producto no encontrado");

                    console.log(`\nDetalle del Producto ID: ${id}`);
                    console.table([data], ["id", "title", "price", "category"]);
                }
                else if (recurso === "products") {
                    const response = await fetch(`${url_API}/products`);
                    let data = await response.json();

                    // Mejoramos la lógica de cantidad
                    if (cantidad) {
                        const limite = parseInt(cantidad);
                        if (!isNaN(limite)) {
                            // Si el usuario pone un número positivo o negativo, slice lo maneja bien.
                            data = limite > 0 ? data.slice(0, limite) : data.slice(limite);
                        }
                    }

                    console.log(`\nListado de Productos (${data.length} resultados):`);
                    console.table(data, ["id", "title", "price", "category"]);
                }
            } catch (error) {
                console.error("❌ Hubo un Error, Producto NO encontrado:", error.message);
            }
            break;

        case "POST":
            // Verificamos que vengan los datos: title, price, category
            if (args.length >= 5 && recurso === "products") {
                const [, , title, price, category] = args;
                try {
                    const response = await fetch(`${url_API}/products`, {
                        method: "POST",
                        headers: { 'Content-Type': 'application/json' },
                        body: JSON.stringify({
                            title,
                            price: parseFloat(price),
                            category
                        })
                    });
                    const data = await response.json();
                    console.log("✅ Producto creado exitosamente:");
                    console.table([data], ["id", "title", "price", "category"]);
                } catch (error) {
                    console.error("❌ Hubo un Error al crear:", error.message);
                }
            } else {
                console.log("Uso: POST products <title> <price> <category>");
            }
            break;

        case "DELETE":
            if (recurso.includes("products/")) {
                const id = recurso.split("/")[1];
                try {
                    const response = await fetch(`${url_API}/products/${id}`, { method: "DELETE" });
                    const data = await response.json();
                    console.log(`🗑️ Eliminamos el producto con ID ${id}:`);
                    // Mostramos el producto eliminado también en formato tabla
                    console.table([data], ["id", "title", "price", "category"]);
                } catch (error) {
                    console.error("❌ Hubo un Error al eliminar:", error.message);
                }
            }
            break;

        default:
            console.log("❌ Comando no reconocido. Use GET, POST o DELETE.");
    }
}

programa_principal(argumentos);
