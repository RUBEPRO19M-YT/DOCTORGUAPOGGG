require("dotenv").config();
console.log("--- DEBUG CHECKPOINT 1: dotenv cargado ---");

const mongoose = require("mongoose");

// Importa tus schemas (verifica que los paths sean correctos)
const Dni = require("./Schemas/dni");
const Carnet = require("./Schemas/carnet");
const Licencia = require("./Schemas/licencia");
const Antecedentes = require("./Schemas/antecedente");
const Ticket = require("./Schemas/ticket");

console.log("--- DEBUG CHECKPOINT 2: Schemas importados ---");

const MONGO_URI = process.env.MONGO_URI;
console.log(
  `--- DEBUG CHECKPOINT 3: MONGO_URI es: ${
    MONGO_URI ? "Cargada" : "UNDEFINED"
  } ---`
);

async function initDB() {
  try {
    // Verificar que la URI exista
    if (!MONGO_URI) {
      console.error(
        "❌ ERROR CRÍTICO: MONGO_URI no está definida en el archivo .env."
      );
      process.exit(1);
    }

    // Conectar a MongoDB
    await mongoose.connect(MONGO_URI);
    console.log("✅ Conectado a MongoDB correctamente");

    // Aquí iría el resto de tu lógica (seed, validaciones, etc.)

    process.exit(0);
  } catch (err) {
    console.error("❌ Error al inicializar la DB:", err);
    process.exit(1);
  }
}

// Ejecutar
initDB();
