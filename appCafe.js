const nombreCafeteria = "Café para llevar";

let carrito = [];
let continuar = true;

let cafes = [
    { id: 1, nombre: "Espresso", precio: 1500 },
    { id: 2, nombre: "Americano", precio: 1700 },
    { id: 3, nombre: "Café con leche", precio: 1900 },
    { id: 4, nombre: "Capuccino", precio: 2200 },
    { id: 5, nombre: "Latte vainilla", precio: 2400 }
];

function seleccionarCafes() {
    let continuarSeleccion = true;

    while (continuarSeleccion) {
        let eleccion = prompt(
    "Hola!, bienvenido/a a nuestra cafetería. Elegí una de las siguientes opciones:\n" +
    "\n1. Espresso - $1500" +
    "\n2. Americano - $1700" +
    "\n3. Café con leche - $1900" +
    "\n4. Capuccino - $2200" +
    "\n5. Latte vainilla - $2400" +
    "\n6. Terminar selección de cafés"
);

        if (eleccion == "1") {
            agregarCafeAlCarrito(1);
            console.log("Su total hasta el momento es de $" + calcularTotal(carrito));
        } else if (eleccion == "2") {
            agregarCafeAlCarrito(2);
            console.log("Su total hasta el momento es de $" + calcularTotal(carrito));
        } else if (eleccion == "3") {
            agregarCafeAlCarrito(3);
            console.log("Su total hasta el momento es de $" + calcularTotal(carrito));
        } else if (eleccion == "4") {
            agregarCafeAlCarrito(4);
            console.log("Su total hasta el momento es de $" + calcularTotal(carrito));
        } else if (eleccion == "5") {
            agregarCafeAlCarrito(5);
            console.log("Su total hasta el momento es de $" + calcularTotal(carrito));
        } else if (eleccion == "6") {
            console.log("Muchas gracias por tu selección. Tu total hasta ahora es de $" + calcularTotal(carrito));
            continuarSeleccion = false;
        } else {
            alert("Opción no válida.");
        }
    }
}

function mostrarMenu() {
    console.log("Cafetería: " + nombreCafeteria);
    console.log("Opciones del simulador:");
    console.log("1 - Agregar cafés al carrito");
    console.log("2 - Eliminar el ultimo producto del carrito");
    console.log("3 - Ver total actual del pedido");
    console.log("4 - Finalizar pedido");
}

function agregarCafeAlCarrito(idCafe) {
    let cafeEncontrado = null;

    for (let i = 0; i < cafes.length; i++) {
        if (cafes[i].id === idCafe) {
            cafeEncontrado = cafes[i];
        }
    }

    if (cafeEncontrado !== null) {
        carrito.push(cafeEncontrado);
        alert("Producto agregado: " + cafeEncontrado.nombre);
    } else {
        alert("No existe un café con ese número. Revisá el menú.");
    }
}

function quitarUltimoProducto() {
    if (carrito.length === 0) {
        alert("El carrito está vacío, no hay nada para quitar.");
    } else {
        let eliminado = carrito.pop();
        alert("Se quitó del carrito: " + eliminado.nombre);
    }
}

function calcularTotal(carritoDeCafes) {
    let total = 0;

    for (let i = 0; i < carritoDeCafes.length; i++) {
        total = total + carritoDeCafes[i].precio;
    }

    return total;
}

function mostrarResumenPedido(nombreCliente) {
    let totalFinal = calcularTotal(carrito);

    console.log("Resumen del pedido");
    console.log("Cliente:", nombreCliente);
    console.log("Cantidad de productos:", carrito.length);

    for (let i = 0; i < carrito.length; i++) {
        console.log("- " + carrito[i].nombre + " | $" + carrito[i].precio);
    }

    console.log("Total a pagar: $" + totalFinal);

    alert(
        "Gracias " + nombreCliente + " por tu pedido en " + nombreCafeteria +
        ".\nEl total es de $" + totalFinal + "."
    );
}

const mostrarCarritoEnConsola = () => {
    console.log("Carrito actual:");
    if (carrito.length === 0) {
        console.log("Todavía no agregaste ningún café.");
    } else {
        for (let i = 0; i < carrito.length; i++) {
            console.log((i + 1) + ") " + carrito[i].nombre + " - $" + carrito[i].precio);
        }
        let totalActual = calcularTotal(carrito);
        console.log("Total parcial: $" + totalActual);
    }
};


let nombreCliente = prompt("Ingresá tu nombre para comenzar tu pedido:");

if (nombreCliente === "" || nombreCliente === null) {
    nombreCliente = "Invitado";
}

seleccionarCafes();

do {
    mostrarMenu();
    mostrarCarritoEnConsola();

    let opcion = prompt(
        "Elegí una opción:\n" +
        "1 - Agregar más cafés al carrito\n" +
        "2 - Eliminar el último producto del carrito\n" +
        "3 - Ver total actual del pedido\n" +
        "4 - Finalizar pedido"
    );

    switch (opcion) {
        case "1":
            seleccionarCafes();
            break;

        case "2":
            quitarUltimoProducto();
            break;

        case "3":
            let totalParcial = calcularTotal(carrito);
            alert("Total parcial de tu pedido: $" + totalParcial + ".");
            break;

        case "4":
            if (carrito.length === 0) {
                alert("Todavía no agregaste ningún café al carrito.");
            } else {
                let confirmar = confirm("¿Querés confirmar tu pedido de " + carrito.length + " producto(s)?");

                if (confirmar) {
                    mostrarResumenPedido(nombreCliente);
                    continuar = false;
                } else {
                    alert("Pedido no confirmado. Podés seguir editando tu carrito.");
                }
            }
            break;

        default:
            alert("Opción no válida. Elegí 1, 2, 3 o 4.");
            break;
    }
} while (continuar);


