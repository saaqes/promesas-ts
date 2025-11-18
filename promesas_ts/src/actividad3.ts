function aplicarDescuento(precio: number): Promise<number> {
  return new Promise((resolve) => {
    setTimeout(() => resolve(precio * 0.9), 1000);
  });
}

function calcularEnvio(): Promise<number> {
  return new Promise((resolve) => {
    setTimeout(() => resolve(5000), 1200);
  });
}

async function calcularTotal(precio: number) {
  console.log("Calculando total...");
  const precioDescuento = await aplicarDescuento(precio);
  const envio = await calcularEnvio();
  console.log("Total a pagar:", precioDescuento + envio);
}

calcularTotal(20000);
