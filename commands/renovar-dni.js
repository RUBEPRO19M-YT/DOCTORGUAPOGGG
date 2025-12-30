const { SlashCommandBuilder } = require("discord.js");
const connectDB = require("../db");
const { roles } = require("../config");

module.exports = {
  data: new SlashCommandBuilder()
    .setName("renovar-dni")
    .setDescription("♻️ Renovar el DNI de un usuario")
    .addUserOption(o => o.setName("usuario").setDescription("Usuario").setRequired(true))
    .addStringOption(o => o.setName("personaje").setDescription("Primer o Segundo Personaje").setRequired(true)
      .addChoices({ name: "Primer Personaje", value: "primer" }, { name: "Segundo Personaje", value: "segundo" })),

  async execute(interaction) {
    if (!interaction.member.roles.cache.has(roles.policia) && !interaction.member.roles.cache.has(roles.staff)) {
      return interaction.reply({ content: "❌ No tienes permisos para renovar DNIs.", ephemeral: true });
    }

    const user = interaction.options.getUser("usuario");
    const personaje = interaction.options.getString("personaje");

    const db = await connectDB();
    const dnis = db.collection("dnis");

    try {
      const dni = await dnis.findOne({ user_id: user.id, personaje });
      if (!dni) return interaction.reply({ content: "❌ Este usuario no tiene DNI.", ephemeral: true });

      const nuevaFecha = new Date(Date.now() + 14 * 24 * 60 * 60 * 1000);
      await dnis.updateOne({ _id: dni._id }, { $set: { expiracion: nuevaFecha } });

      return interaction.reply({
        content: `✅ DNI renovado para ${dni.nombre} ${dni.apellidos}. Nuevo vencimiento: ${nuevaFecha.toLocaleDateString()}`,
        ephemeral: true
      });
    } catch (error) {
      console.error(error);
      interaction.reply({ content: "❌ Error al renovar DNI.", ephemeral: true });
    }
  }
};
