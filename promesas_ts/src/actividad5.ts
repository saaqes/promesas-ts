function validarPago(): Promise<string> {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      Math.random() > 0.2 ? resolve("Pago validado") : reject("Error en el pago");
    }, 1500);
  });
}

function confirmarPago(): Promise<string> {
  return new Promise((resolve) => {
    setTimeout(() => resolve("Transacción confirmada"), 1500);
  });
}

validarPago()
  .then((res) => {
    console.log(res);
    return confirmarPago();
  })
  .then((res) => console.log(res))
  .catch((err) => console.log("Error:", err));
