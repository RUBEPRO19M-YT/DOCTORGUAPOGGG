const { SlashCommandBuilder } = require("discord.js");
const connectDB = require("../db");
const { roles } = require("../config");

module.exports = {
  data: new SlashCommandBuilder()
    .setName("reactivar-carnet")
    .setDescription("♻️ Reactivar carnet retirado")
    .addUserOption(o => o.setName("usuario").setDescription("Usuario").setRequired(true))
    .addStringOption(o => o.setName("personaje").setDescription("Personaje").setRequired(true)
      .addChoices({ name: "Primer Personaje", value: "primer" }, { name: "Segundo Personaje", value: "segundo" })),

  async execute(interaction) {
    if (!interaction.member.roles.cache.has(roles.policia) && !interaction.member.roles.cache.has(roles.staff)) {
      return interaction.reply({ content: "❌ No tienes permisos.", ephemeral: true });
    }

    const user = interaction.options.getUser("usuario");
    const personaje = interaction.options.getString("personaje");

    const db = await connectDB();
    const carnets = db.collection("carnets");

    try {
      const carnet = await carnets.findOne({ user_id: user.id, personaje });
      if (!carnet) return interaction.reply({ content: "❌ No tiene carnet.", ephemeral: true });

      await carnets.updateOne({ _id: carnet._id }, { $set: { activo: true } });
      return interaction.reply({ content: "✅ Carnet reactivado.", ephemeral: true });
    } catch (error) {
      console.error(error);
      interaction.reply({ content: "❌ Error al reactivar carnet.", ephemeral: true });
    }
  }
};
