export function invertirCadena(texto) {
  return texto.split('').reverse().join('');
}

export function esPalindromo(texto){
   if (texto === invertirCadena(texto)){
    const message = `La palabra ${texto} es un palindromo`
    return message
   }else{
    const message = `La palabra ${texto} no es un palindromo`
    return message
   }
}

