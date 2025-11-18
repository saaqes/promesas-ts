function fuenteClima(nombre: string, tiempo: number): Promise<string> {
  return new Promise((resolve) => {
    setTimeout(() => resolve(`${nombre}: 25°C`), tiempo);
  });
}

Promise.race([
  fuenteClima("FuenteA", 3000),
  fuenteClima("FuenteB", 2000),
  fuenteClima("FuenteC", 4000),
]).then((res) => console.log("Fuente más rápida:", res));
