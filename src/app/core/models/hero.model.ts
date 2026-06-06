// ============================================
// hero.model.ts - Modelo de datos del Héroe
// ============================================
// Las interfaces en TypeScript definen la "forma" de un objeto,
// es decir, qué propiedades tiene y de qué tipo es cada una.
// No generan código JavaScript, solo sirven para que el editor
// nos avise si usamos mal los datos.

// Interfaz que define los atributos de combate del superhéroe
export interface HeroAttributes {
    agility: number;      // Agilidad   - valor del 0 al 10
    strength: number;     // Fuerza     - valor del 0 al 10
    weight: number;       // Peso       - valor del 0 al 10
    endurance: number;    // Resistencia - valor del 0 al 10
    charisma: number;     // Carisma    - valor del 0 al 10
}

// Interfaz principal del Superhéroe
export interface Hero {
    id: string;                  // Identificador único que devuelve la API
    name: string;                // Nombre único del héroe
    image: string;               // Imagen en formato base64 (128x128px)
    attributes: HeroAttributes;  // Objeto con los 5 atributos
}

// Interfaz para crear/editar un héroe (sin id, porque lo genera la API)
export interface HeroPayload {
    name: string;
    image: string;
    attributes: HeroAttributes;
}