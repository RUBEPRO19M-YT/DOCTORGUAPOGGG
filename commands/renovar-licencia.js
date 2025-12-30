const { SlashCommandBuilder } = require("discord.js");
const connectDB = require("../db");

module.exports = {
  data: new SlashCommandBuilder()
    .setName("renovar-licencia")
    .setDescription("🔄 Renovar Licencia de Armas")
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
      if (!licencia) return interaction.reply({ content: "❌ No se encontró licencia para este personaje.", ephemeral: true });

      const nuevaExpiracion = new Date(Date.now() + 30 * 24 * 60 * 60 * 1000);
      await licencias.updateOne({ user_id: user.id, personaje }, { $set: { expiracion: nuevaExpiracion, activo: true } });

      return interaction.reply({ content: `✅ Licencia de ${user.username} (${personaje}) renovada hasta ${nuevaExpiracion.toLocaleDateString("es-ES")}.`, ephemeral: true });
    } catch (error) {
      console.error(error);
      interaction.reply({ content: "❌ Error al renovar licencia.", ephemeral: true });
    }
  }
};
