const mongoose = require("mongoose");

const multaSchema = new mongoose.Schema({
  user_id: { type: String, required: true },
  personaje: { type: String, enum: ["primer", "segundo"], required: true },
  monto: { type: Number, required: true }, // 💰 Cantidad de la multa
  motivo: { type: String, required: true }, // 📜 Motivo / artículos infringidos
  placa: { type: String, required: true },  // 👮 Placa del oficial
  foto: { type: String },                   // 📸 Evidencia opcional
  pagada: { type: Boolean, default: false },
  codigo: { type: String, unique: true },   // Código M-00001
  fecha: { type: Date, default: Date.now }
});

// 🔢 Generador de código incremental
multaSchema.pre("save", async function (next) {
  if (this.codigo) return next();

  try {
    const last = await mongoose.model("Multa").findOne().sort({ codigo: -1 });
    let nextNumber = 1;

    if (last && last.codigo) {
      const num = parseInt(last.codigo.split("-")[1]);
      if (!isNaN(num)) nextNumber = num + 1;
    }

    this.codigo = `M-${String(nextNumber).padStart(5, "0")}`;
    next();
  } catch (err) {
    next(err);
  }
});

module.exports = mongoose.model("Multa", multaSchema);
