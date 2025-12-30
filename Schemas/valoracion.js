const mongoose = require("mongoose");

const valoracionSchemas = new mongoose.Schema({
    staffId: { type: String, required: true },      // ID del staff valorado
    puntuacion: { type: Number, required: true },   // Puntuación del 1 al 10
    comentario: { type: String, required: true },   // Comentario de la valoración
    autorId: { type: String, required: true }       // ID del usuario que valora
}, {
    timestamps: true // 🔹 añade createdAt y updatedAt automáticamente
});

module.exports = mongoose.model("valoracion", valoracionSchemas);
