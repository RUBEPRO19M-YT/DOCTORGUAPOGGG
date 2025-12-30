const { SlashCommandBuilder } = require("discord.js");
const License = require("../Schemas/license");

module.exports = {
  data: new SlashCommandBuilder()
    .setName("license-control")
    .setDescription("Controla la licencia del sistema (solo propietario)")
    .addStringOption(opt =>
      opt.setName("guildid")
         .setDescription("ID del servidor al que aplicar la licencia")
         .setRequired(true)
    )
    .addBooleanOption(opt =>
      opt.setName("activar")
         .setDescription("Activar o desactivar la licencia")
         .setRequired(true)
    )
    .addStringOption(opt =>
      opt.setName("motivo")
         .setDescription("Motivo de desactivación o comentario")
         .setRequired(false)
    ),
  
  async execute(interaction) {
    // Solo propietario
    if (interaction.user.id !== process.env.OWNER_ID) {
      return interaction.reply({ content: "❌ Solo el propietario puede usar este comando.", ephemeral: true });
    }

    const guildId = interaction.options.getString("guildid");
    const activate = interaction.options.getBoolean("activar");
    const reason = interaction.options.getString("motivo") || null;

    let license = await License.findOne({ guildId, licenseKey: process.env.LICENSE_KEY });
    if (!license) {
      // Crear si no existe
      license = new License({ guildId, licenseKey: process.env.LICENSE_KEY });
    }

    license.isActive = activate;
    if (!activate) license.reason = reason;
    else license.reason = null;
    await license.save();

    return interaction.reply({ content: `✅ Licencia para servidor ${guildId} ${activate ? "activada" : "desactivada"}. ${reason ? `Motivo: ${reason}` : ""}` });
  }
};
