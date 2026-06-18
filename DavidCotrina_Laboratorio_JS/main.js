// FASE 1: Inicialización y primera línea
console.log("Iniciando laboratorio...");

// FASE 2: Variables y literales primitivos
const nombreCurso = "Desarrollo de Aplicaciones Web 1";
let edad = 20;
let esEstudiante = true;

console.log("Nombre del curso:", "Desarrollo de Aplicaciones Web 1");
console.log("Edad:", 20, "es",typeof edad);
console.log("Es estudiante:", true, "es",typeof esEstudiante );

// FASE 3: Literales de cadena y plantillas
let nombre = "David";
let saludo = `Hola ${nombre}, tienes ${edad} años.`;

console.log("Nombre:", nombre, "es", typeof nombre);
console.log(saludo);

const mensajeMultilinea = `Me llamo David Salvador Cotrina Requejo,
tengo 20 años,
y estoy estudiando Ingeniería de Sistemas.`;

console.log(mensajeMultilinea);

// FASE 4: Control de flujo con literales
let saborFavorito = "Fresa";

if(saborFavorito === "Chocolate") {
    console.log("Chocolate es mi sabor favorito");
} else {
    console.log("Mi sabor favorito es otro.");
}

const opcion = 2;

switch(opcion) {
    case 1:
        console.log("Opcion 1: Mostrar datos del estudiante");
        break;
    case 2:
        console.log("Opcion 2: Ejecutar el laboratorio.");
        break;
    case 3:
        console.log("Opcion 3: Finalizar el programa.");
        break;
    default:
        console.log("Opcion no valida");
        break;
}

// FASE 5: Bucles e iteración
for(let i = 0; i < 10; i++) {
    console.log(`Iteración número: ${i}`);
}