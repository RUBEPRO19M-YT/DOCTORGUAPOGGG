const mongoose = require("mongoose");

const LicenciaSchema = new mongoose.Schema({
  user_id: { type: String, required: true },
  personaje: { type: String, enum: ["primer", "segundo"], required: true },
  tipo_a: { type: Boolean, default: false }, // Armas largas
  tipo_b: { type: Boolean, default: false }, // Armas cortas
  activo: { type: Boolean, default: true },
  fecha: { type: Date, default: Date.now },
  renovacion: { type: Date, default: () => new Date(Date.now() + 1000 * 60 * 60 * 24 * 60) } // 2 meses
});

module.exports = mongoose.model("Licencia", LicenciaSchema);
