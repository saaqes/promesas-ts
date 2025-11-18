function cargarImagen(nombre: string, tiempo: number): Promise<string> {
  return new Promise((resolve) => {
    setTimeout(() => resolve(`${nombre} cargada`), tiempo);
  });
}

Promise.all([
  cargarImagen("Imagen1", 2000),
  cargarImagen("Imagen2", 2500),
  cargarImagen("Imagen3", 1500),
]).then((res) => {
  console.log("Imágenes cargadas:");
  res.forEach((img) => console.log(img));
});
