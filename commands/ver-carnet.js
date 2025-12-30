const { SlashCommandBuilder, EmbedBuilder } = require("discord.js");
const Carnet = require("../Schemas/carnet");

module.exports = {
  data: new SlashCommandBuilder()
    .setName("ver-carnet")
    .setDescription("📄 Ver tu carnet de conducir")
    .addStringOption(o => o.setName("personaje").setDescription("Selecciona el personaje").setRequired(true)
      .addChoices({ name: "Primer", value: "primer" }, { name: "Segundo", value: "segundo" })),

  async execute(interaction) {
    const jugador = interaction.user;
    const personaje = interaction.options.getString("personaje");

    try {
      const carnet = await Carnet.findOne({ user_id: jugador.id, personaje, activo: true });
      if (!carnet) return interaction.reply({ content: "❌ No tienes carnet activo.", ephemeral: true });

      const embed = new EmbedBuilder()
        .setTitle(`🚗 Carnet - ${personaje}`)
        .setColor("#0099ff")
        .addFields(
          { name: "Personaje", value: personaje, inline: true },
          { name: "Puntos", value: carnet.puntos.toString(), inline: true },
          { name: "Vence", value: carnet.renovacion.toLocaleDateString("es-ES"), inline: true },
          { name: "Tipos", value:
              `A: ${carnet.tipo_a ? "✅" : "❌"}\n` +
              `B: ${carnet.tipo_b ? "✅" : "❌"}\n` +
              `C: ${carnet.tipo_c ? "✅" : "❌"}\n` +
              `D: ${carnet.tipo_d ? "✅" : "❌"}\n` +
              `E: ${carnet.tipo_e ? "✅" : "❌"}`
          },
          { name: "Activo", value: carnet.activo ? "✅ Sí" : "❌ No", inline: true }
        )
        .setFooter({ text: "Sistema Judicial | Madrid RP" })
        .setTimestamp();

      return interaction.reply({ embeds: [embed] });
    } catch (error) {
      console.error(error);
      interaction.reply({ content: "❌ Error al obtener carnet.", ephemeral: true });
    }
  }
};
