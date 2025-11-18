function validarCorreo(): Promise<string> {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const esValido = Math.random() > 0.3;
      esValido ? resolve("El Correo válido") : reject("El Correo ya registrado");
    }, 1500);
  });
}

function guardarUsuario(): Promise<string> {
  return new Promise((resolve) => {
    setTimeout(() => resolve("Usuario guardado en base de datos"), 2000);
  });
}

validarCorreo()
  .then((res) => {
    console.log(res);
    return guardarUsuario();
  })
  .then((res) => console.log(res))
  .catch((err) => console.log("Error:", err));
