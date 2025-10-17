// Eje 1: Crea un array con una longitud de 10 elementos. Imprímelo por consola.

const array = [0,1,2,3,4,5,6,7,8,9]

// console.log(array);

// Eje 2: Muestra por consola los elementos en las posiciones 3 y 6 del array.

console.log(array[2], array[5]);

// Eje 3 Muestra por consola la longitud del array.

console.log(array.length);

// Eje 4 Añade un valor al inicio del array. Muestra el array actualizado por consola.

array.unshift(-1);

console.log(array);

// Eje 5 Añade un valor al final del array. Muestra el array actualizado por consola.

array.push(10);

console.log(array);


// Eje 6 Elimina los elementos de las posiciones 5 y 6. Muestra el array actualizado por consola.

array.splice(4,2);
console.log(array);

// Eje 7 Elige un valor del array y muestra por consola su posición (índice).

console.log(`El valor 5 está en la posición ${array.indexOf(5)}`);


// Eje 8 Invierte el orden del array usando .reverse(). Muestra el resultado por consola.

console.log([...array].reverse());


// Eje 9 Convierte el array en un string separado por comas usando .join(). Muestra el resultado por consola.

console.log(array.join(','));


// Eje 10 Separa el string y vuelve a convertirlo en array usando .split().

