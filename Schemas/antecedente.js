const mongoose = require("mongoose");

const AntecedenteSchema = new mongoose.Schema({
  codigo: { type: String, required: true, unique: true },
  user_id: { type: String, required: true },
  personaje: { type: String, required: true },
  placa: { type: String, required: true },
  delito: { type: String, required: true }, // 👈 este campo antes faltaba
  multa: { type: Number, required: true },
  fianza: { type: Number, required: true },
  puntos: { type: Number, default: 0 },
  objetos: { type: String, default: null },
  foto: { type: String, default: null },
  creado: { type: Date, default: Date.now }
});

module.exports = mongoose.model("Antecedente", AntecedenteSchema);
