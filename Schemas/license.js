const mongoose = require("mongoose");

const licenseSchema = new mongoose.Schema({
  licenseKey: { type: String, required: true, unique: true },
  guildId: { type: String, required: true },
  isActive: { type: Boolean, default: true },
  reason: { type: String, default: "Licencia inactiva" }, // Motivo de inactividad
  expiresAt: { type: Date, default: null }
});

module.exports = mongoose.model("License", licenseSchema);
