const mongoose = require('mongoose');

const VotacionSchema = new mongoose.Schema({
    mensajeId: { type: String, required: true, unique: true },
    evento: { type: String },
    descripcion: { type: String, required: true },
    hora: { type: String, required: true },
    validez: { type: Number, required: true },
    votosNecesarios: { type: Number, required: true },
    organizador: { type: String, required: true },
    usuarios: [
        {
            userId: String,
            voto: String
        }
    ],
    abierta: { type: Boolean, default: true }
});

module.exports = mongoose.model('Votacion', VotacionSchema);
