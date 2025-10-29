// Functions.

/*
// Forma 1: Funcion sin parametros.
function saludar() {
  console.log('Hola');
}
saludar();
 */

/*
// Forma 2: Pasando el nombre como parámetro.
const saludar = (nombre) => {
    console.log(`Hola, ${nombre}`);
};

saludar('Byzkho');
saludar('María');
saludar('Carlos');
 */

// Forma 3: Asignando una funcion a una variable
const nombre = "Byzkho";
const saludar = () => {
  console.log(`Hola, mi nombre es ${nombre}`);
};
saludar();

/*
// Forma 3: Función tradicional (sin arrow function).
function saludar(nombre) {
   console.log(`Hola, mi nombre es ${nombre}`);
}

saludar('Byzkho');
// VENTAJA: Sintaxis más clásica y clara para principiantes.
 */

/*
// Forma 4: La función retornando el saludo.
const saludar = (nombre) => {
   return `Hola, mi nombre es ${nombre}`;
};

const mensaje = saludar('Byzkho');
console.log(mensaje);
// VENTAJA: Puedes guardar el valor y usarlo en otros lugares del programa.
 */

/*
// Forma : Funcion tipo flecha
const saludar = () => {
 console.log('Hola');

};
saludar();
 */
