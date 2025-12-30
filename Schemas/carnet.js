const mongoose = require("mongoose");

const CarnetSchema = new mongoose.Schema({
  user_id: { type: String, required: true },
  personaje: { type: String, enum: ["primer", "segundo"], required: true },
  tipo_a: { type: Boolean, default: false }, // Todoterreno
  tipo_b: { type: Boolean, default: false }, // Exótico
  tipo_c: { type: Boolean, default: false }, // Clásico
  tipo_d: { type: Boolean, default: false }, // Deportivo
  tipo_e: { type: Boolean, default: false }, // Eléctrico
  puntos: { type: Number, default: 20 },
  activo: { type: Boolean, default: true },
  fecha: { type: Date, default: Date.now },
  renovacion: { type: Date, default: () => new Date(Date.now() + 1000 * 60 * 60 * 24 * 60) } // 2 meses
});

module.exports = mongoose.model("Carnet", CarnetSchema);
