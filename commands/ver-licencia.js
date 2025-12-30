const { SlashCommandBuilder, EmbedBuilder } = require("discord.js");
const connectDB = require("../db");

module.exports = {
  data: new SlashCommandBuilder()
    .setName("ver-licencia")
    .setDescription("🔫 Ver Licencia de Armas de un usuario")
    .addUserOption(o => o.setName("usuario").setDescription("Usuario").setRequired(true))
    .addStringOption(o => o.setName("personaje").setDescription("Personaje").setRequired(true)
      .addChoices({ name: "Primer Personaje", value: "primer" }, { name: "Segundo Personaje", value: "segundo" })),

  async execute(interaction) {
    const user = interaction.options.getUser("usuario");
    const personaje = interaction.options.getString("personaje");

    const db = await connectDB();
    const licencias = db.collection("licencias");

    try {
      const licencia = await licencias.findOne({ user_id: user.id, personaje });
      if (!licencia) return interaction.reply({ content: "❌ No tiene licencia.", ephemeral: true });

      const estado = licencia.activo ? "✅ Activa" : "❌ Inactiva";

      const embed = new EmbedBuilder()
        .setTitle(`🔫 Licencia de Armas - ${user.username}`)
        .setColor("#0099ff")
        .addFields(
          { name: "Personaje", value: personaje, inline: true },
          { name: "Tipos", value: `A: ${licencia.tipo_a ? "✅" : "❌"}\nB: ${licencia.tipo_b ? "✅" : "❌"}`, inline: true },
          { name: "Estado", value: estado, inline: true },
          { name: "Caduca", value: licencia.expiracion.toLocaleDateString("es-ES"), inline: true }
        )
        .setFooter({ text: "Sistema Judicial | Madrid RP" })
        .setTimestamp();

      return interaction.reply({ embeds: [embed] });
    } catch (error) {
      console.error(error);
      interaction.reply({ content: "❌ Error al obtener licencia.", ephemeral: true });
    }
  }
};
