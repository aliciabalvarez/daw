/* ============================================================
   TAREA DWEC03 · Objetos predefinidos de JavaScript
   Alicia Barroso Álvarez
   Objetos usados: window, location, navigator, document,
   String, Date y Math.
   ============================================================ */


/* ------------------------------------------------------------
   PARTE 1. Ventana nueva
   Dentro de una función: abrir una ventana nueva no
   redimensionable y escribir en ella la información pedida.
   ------------------------------------------------------------ */
function abrirVentanaNueva() {
    // window.open(URL, nombre, características)
    // - URL vacía: la ventana se abre en blanco y escribimos nosotros en ella.
    // - resizable=no: no redimensionable (los navegadores actuales pueden ignorarlo).
    const ventana = window.open("", "nueva", "width=500,height=300,resizable=no");

    // Si el navegador bloquea las ventanas emergentes, open() devuelve null.
    if (ventana == null) {
        alert("El navegador ha bloqueado la ventana nueva. Permite las ventanas emergentes y recarga la página.");
        return;
    }

    // Lo que se escribe en la ventana nueva va por SU document: ventana.document
    ventana.document.write("<h3>Ejemplo de Ventana Nueva</h3>");

    // location y navigator son los de esta página (la ventana principal)
    ventana.document.write("<p>URL completa: " + location.href + "</p>");
    ventana.document.write("<p>Protocolo utilizado: " + location.protocol + "</p>");
    ventana.document.write("<p>Nombre en código del navegador: " + navigator.appCodeName + "</p>");

    // javaEnabled() es un MÉTODO (lleva paréntesis) y devuelve true o false
    if (navigator.javaEnabled()) {
        ventana.document.write("<p>Java SI disponible en esta ventana</p>");
    } else {
        ventana.document.write("<p>Java NO disponible en esta ventana</p>");
    }

    // Cerramos el flujo de escritura de la ventana nueva
    ventana.document.close();
}

abrirVentanaNueva();


/* ------------------------------------------------------------
   PARTE 2. Ventana principal
   Fuera de la función: título y petición de datos con prompt().
   ------------------------------------------------------------ */
document.write("<h1>TAREA DWEC03</h1><hr>");

// prompt() devuelve siempre un texto (o null si se pulsa Cancelar)
const nombre = prompt("Introduce tu nombre:", "");
const apellidos = prompt("Introduce tus apellidos:", "");

// Los datos de la fecha llegan como texto: parseInt() los convierte en números
const dia = parseInt(prompt("Introduce el día de tu nacimiento (1-31):", ""));
const mes = parseInt(prompt("Introduce el mes de tu nacimiento (1-12):", ""));
const anio = parseInt(prompt("Introduce el año de tu nacimiento (por ejemplo 1990):", ""));


/* ------------------------------------------------------------
   PARTE 3. Resultados
   ------------------------------------------------------------ */

// Nombre completo: nombre + espacio + apellidos
const nombreCompleto = nombre + " " + apellidos;

// --- Métodos de String ---
// Buscamos la A en mayúsculas para encontrar tanto "A" como "a".
// Las posiciones empiezan en 0 y si no la encuentra devuelve -1.
const nombreMayus = nombreCompleto.toUpperCase();
const primeraA = nombreMayus.indexOf("A");
const ultimaA = nombreMayus.lastIndexOf("A");

document.write("<p>Buenos días " + nombreCompleto + "</p>");
document.write("<p>Tu nombre tiene " + nombreCompleto.length + " caracteres, incluidos espacios.</p>");   // length: propiedad, sin paréntesis

if (primeraA == -1) {
    document.write("<p>Tu nombre no tiene ninguna letra A.</p>");
} else {
    document.write("<p>La primera letra A de tu nombre está en la posición: " + primeraA + "</p>");
    document.write("<p>La última letra A de tu nombre está en la posición: " + ultimaA + "</p>");
}

document.write("<p>Tu nombre menos las 3 primeras letras es: " + nombreCompleto.substring(3) + "</p>");   // desde la posición 3 hasta el final
document.write("<p>Tu nombre todo en mayúsculas es: " + nombreMayus + "</p>");

// --- Objeto Date ---
// ¡Ojo! En Date los meses van de 0 (enero) a 11 (diciembre): hay que restar 1 al mes.
const nacimiento = new Date(anio, mes - 1, dia);
const hoy = new Date();

// Edad: diferencia de años, y uno menos si este año aún no ha llegado el cumpleaños
let edad = hoy.getFullYear() - nacimiento.getFullYear();
const yaCumplio = hoy.getMonth() > nacimiento.getMonth() ||
    (hoy.getMonth() == nacimiento.getMonth() && hoy.getDate() >= nacimiento.getDate());
if (!yaCumplio) {
    edad--;
}
document.write("<p>Tu edad es: " + edad + " años.</p>");

// getDay() da el día de la semana: 0 = domingo, 1 = lunes... 6 = sábado
const diasSemana = ["domingo", "lunes", "martes", "miércoles", "jueves", "viernes", "sábado"];
document.write("<p>Naciste un feliz " + diasSemana[nacimiento.getDay()] + " del año " + nacimiento.getFullYear() + ".</p>");

// --- Objeto Math (no se crea con new: se usa directamente) ---
// Math.cos() trabaja en radianes: esto es el coseno de 180 radianes.
// (El coseno de 180 grados sería Math.cos(Math.PI), que da -1.)
document.write("<p>El coseno de 180 es: " + Math.cos(180) + "</p>");
document.write("<p>El número mayor de (34,67,23,75,35,19) es: " + Math.max(34, 67, 23, 75, 35, 19) + "</p>");
document.write("<p>Ejemplo de número al azar: " + Math.random() + "</p>");
