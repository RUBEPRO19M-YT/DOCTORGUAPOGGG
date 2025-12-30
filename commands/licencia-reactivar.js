const { SlashCommandBuilder } = require("discord.js");
const connectDB = require("../db");

module.exports = {
  data: new SlashCommandBuilder()
    .setName("licencia-reactivar")
    .setDescription("♻️ Reactivar Licencia de Armas retirada")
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
      if (!licencia) return interaction.reply({ content: "❌ No se encontró licencia.", ephemeral: true });
      if (licencia.activo) return interaction.reply({ content: "⚠️ La licencia ya está activa.", ephemeral: true });

      await licencias.updateOne({ user_id: user.id, personaje }, { $set: { activo: true } });
      return interaction.reply({ content: `✅ Licencia de ${user.username} (${personaje}) reactivada.`, ephemeral: true });
    } catch (error) {
      console.error(error);
      interaction.reply({ content: "❌ Error al reactivar licencia.", ephemeral: true });
    }
  }
};
