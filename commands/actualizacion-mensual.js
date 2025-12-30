require("dotenv").config();
const { SlashCommandBuilder } = require("discord.js");
const connectDB = require("../db");

module.exports = {
  data: new SlashCommandBuilder()
    .setName("actualizacion-mensual")
    .setDescription("🗓️ Ejecutar actualización mensual de DNIs, Licencias y Carnets"),

  async execute(interaction) {

    if (interaction.user.id !== process.env.DEVELOPER) {
      return interaction.reply({
        content: "❌ Este comando solo puede ser ejecutado por el **dueño del sistema**.",
        ephemeral: true
      });
    }

    const db = await connectDB();
    const ahora = new Date();
    const colecciones = ["dnis", "licencias", "carnets"];

    try {
      for (const col of colecciones) {
        await db.collection(col).updateMany(
          { expiracion: { $lt: ahora } },
          { $set: { activo: false } }
        );
      }
      interaction.reply({
        content: "✅ Actualización mensual completada.",
        ephemeral: true
      });
    } catch (error) {
      console.error(error);
      interaction.reply({
        content: "❌ Error al ejecutar actualización mensual.",
        ephemeral: true
      });
    }
  }
};
