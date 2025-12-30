const mongoose = require("mongoose");

const DniSchema = new mongoose.Schema({
  user_id: { type: String, required: true },
  personaje: { type: String, enum: ["primer", "segundo"], required: true },
  nombre: String,
  apellidos: String,
  nacionalidad: String,
  sexo: String,
  fecha_nacimiento: String,
  foto: String,
  numero: String,
  activo: { type: Boolean, default: true },
  creado: { type: Date, default: Date.now },
  expiracion: { type: Date, default: () => new Date(Date.now() + 14*24*60*60*1000) }
});

module.exports = mongoose.model("Dni", DniSchema);

