// 1. CLASE: La plantilla general de lo que es un televisor
class Televisor {
    
    constructor(marca) {
        // 2. ATRIBUTOS: El estado inicial del televisor al sacarlo de la caja
        this.marca = marca;
        this.encendido = false; // Todos vienen apagados por defecto
        this.canalActual = 1;
        this.volumen = 10;
    }

    // 3. MÉTODOS: Las acciones que harías con el control remoto
    encenderApagar() {
        this.encendido = !this.encendido; // Invierte el estado (de false a true, o viceversa)
        
        if (this.encendido) {
            console.log(`🟢 [${this.marca}] se ha ENCENDIDO. Canal: ${this.canalActual} | Volumen: ${this.volumen}`);
        } else {
            console.log(`🔴 [${this.marca}] se ha APAGADO.`);
        }
    }

    cambiarCanal(nuevoCanal) {
        // Verificamos primero si el televisor está encendido
        if (!this.encendido) {
            console.log(`❌ Error: No puedes cambiar el canal, el televisor [${this.marca}] está apagado.`);
            return; // Detiene la ejecución del método
        }
        
        this.canalActual = nuevoCanal;
        console.log(`📺 [${this.marca}] cambió al canal ${this.canalActual}.`);
    }

    modificarVolumen(cantidad) {
        if (!this.encendido) {
            console.log(`❌ Error: No puedes cambiar el volumen, el televisor [${this.marca}] está apagado.`);
            return;
        }

        this.volumen += cantidad;
        
        // Lógica de seguridad para que el volumen no pase de 100 ni baje de 0
        if (this.volumen > 100) this.volumen = 100;
        if (this.volumen < 0) this.volumen = 0;

        console.log(`🔊 [${this.marca}] Volumen actual: ${this.volumen}`);
    }
}

// 4. INSTANCIAS: Creamos dos televisores físicos y reales a partir de nuestra clase
const tvHabitacion = new Televisor("Samsung");
const tvSala = new Televisor("LG");

// --- Ejecutando el código en la terminal ---
console.log("--- INICIANDO SIMULACIÓN ---");

// Intentamos interactuar con la TV de la habitación estando apagada
tvHabitacion.cambiarCanal(5); 

// Encendemos la TV de la habitación y la usamos
tvHabitacion.encenderApagar();
tvHabitacion.cambiarCanal(5);
tvHabitacion.modificarVolumen(15); // Sube 15 puntos

console.log("\n--- MIENTRAS TANTO, EN LA SALA ---");

// La TV de la sala tiene su propio estado independiente
tvSala.encenderApagar();
tvSala.modificarVolumen(-20); // Intentamos bajar el volumen por debajo de 0
tvSala.encenderApagar(); // Apagamos la TV de la sala