const { SlashCommandBuilder } = require("discord.js");
const Antecedente = require("../Schemas/antecedente");

module.exports = {
  data: new SlashCommandBuilder()
    .setName("eliminar-antecedente")
    .setDescription("❌ Elimina un antecedente por su código")
    .addStringOption(opt =>
      opt.setName("codigo")
        .setDescription("Código del antecedente (ej: A-00001)")
        .setRequired(true)
    ),

  async execute(interaction) {
    try {
      await interaction.deferReply({ ephemeral: true });

      const codigo = interaction.options.getString("codigo");

      const eliminado = await Antecedente.findOneAndDelete({ codigo });

      if (!eliminado) {
        return interaction.editReply(`⚠️ No encontré ningún antecedente con el código **${codigo}**.`);
      }

      return interaction.editReply(`✅ Antecedente **${codigo}** eliminado correctamente.`);
    } catch (err) {
      console.error(err);
      return interaction.editReply("❌ Error al eliminar el antecedente.");
    }
  }
};
