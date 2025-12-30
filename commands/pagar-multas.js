const { SlashCommandBuilder } = require("discord.js");
const Multa = require("../Schemas/multa");

module.exports = {
  data: new SlashCommandBuilder()
    .setName("multa-pagar")
    .setDescription("💰 Pagar una multa pendiente")
    .addStringOption(o =>
      o.setName("codigo")
        .setDescription("Código de la multa (ej: M-00001)")
        .setRequired(true)
    ),

   async execute(interaction) { 
               const embed = new EmbedBuilder()
                .setColor("#ff0000ff")
                .setTitle("🔐 Comando En Mantermiento")
                .setDescription(`El comando ha sido deshabilitado por el desarollador con el motivo de labores de manterimiento, Gracias.`)
                .setTimestamp();
             
 /*    const codigo = interaction.options.getString("codigo"); */

    /* try {
      const multa = await Multa.findOne({ codigo });

      if (!multa) return interaction.reply({ content: "❌ No encontré ninguna multa con ese código.", ephemeral: true });
      if (multa.pagada) return interaction.reply({ content: "⚠️ Esa multa ya está pagada.", ephemeral: true });

      multa.pagada = true;
      await multa.save();

      return interaction.reply({ content: `✅ La multa con código **${codigo}** ha sido pagada.`, ephemeral: true });
    } catch (err) {
      console.error(err);
      return interaction.reply({ content: "❌ Error al pagar la multa.", ephemeral: true });
    } */
  }
};
