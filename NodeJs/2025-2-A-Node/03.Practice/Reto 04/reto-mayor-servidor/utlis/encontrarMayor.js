function encontrarMayor(numeros) {
  const numerosConvertidos = numeros.map(Number);

  // Validar que todos los valores sean números válidos
  const contieneInvalido = numerosConvertidos.some(n => isNaN(n));
  if (contieneInvalido) {
    throw new Error('Todos los valores deben ser números válidos.');
  }

  const mayor = Math.max(...numerosConvertidos);
  return {
    numeros: numerosConvertidos,
    mayor
  };
}

module.exports = encontrarMayor;
