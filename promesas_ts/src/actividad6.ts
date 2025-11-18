function servidor12(nombre: string, tiempo: number, puedeFallar = false): Promise<string> {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (puedeFallar && Math.random() < 0.3) reject(`${nombre} falló`);
      else resolve(`${nombre} completado`);
    }, tiempo);
  });
}

Promise.allSettled([
  servidor12("Servidor A", 2000, true),
  servidor12("Servidor B", 3000, true),
  servidor12("Servidor C", 1500, true),
]).then((resultados) => {
  resultados.forEach((r) => {
    if (r.status === "fulfilled") console.log(r.value);
    else console.log(r.reason);
  });
  console.log("Procesos completados");
});
