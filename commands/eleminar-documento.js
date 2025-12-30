const { SlashCommandBuilder } = require("discord.js");
const mongoose = require("mongoose");
require("dotenv").config();

// 👇 Importa tus modelos
const Dni = require("../Schemas/dni");
const Carnet = require("../Schemas/carnet");
const Licencia = require("../Schemas/licencia");

module.exports = {
  data: new SlashCommandBuilder()
    .setName("eliminar-documento")
    .setDescription("🗑️ Elimina un DNI, Carnet o Licencia de un personaje")
    .addUserOption(o =>
      o.setName("usuario")
        .setDescription("👤 Usuario dueño del documento")
        .setRequired(true))
    .addStringOption(o =>
      o.setName("personaje")
        .setDescription("👥 Selecciona el personaje")
        .setRequired(true)
        .addChoices(
          { name: "Primer Personaje", value: "primer" },
          { name: "Segundo Personaje", value: "segundo" }
        ))
    .addStringOption(o =>
      o.setName("documento")
        .setDescription("📄 Tipo de documento a eliminar")
        .setRequired(true)
        .addChoices(
          { name: "DNI", value: "dnis" },
          { name: "Carnet", value: "carnets" },
          { name: "Licencia de Armas", value: "licencias" }
        )),

  async execute(interaction) {
    // 🔐 Restricción solo Staff
    if (!interaction.member.roles.cache.has(process.env.ROLE_STAFF)) {
      return interaction.reply({
        content: "❌ No tienes permisos para eliminar documentos.",
        flags: 64 // 👈 reemplaza ephemeral: true (deprecated)
      });
    }

    const usuario = interaction.options.getUser("usuario");
    const personaje = interaction.options.getString("personaje");
    const tipoDocumento = interaction.options.getString("documento");

    // 👇 Selecciona el modelo correcto según el tipo
    let Modelo;
    if (tipoDocumento === "dnis") Modelo = Dni;
    else if (tipoDocumento === "carnets") Modelo = Carnet;
    else if (tipoDocumento === "licencias") Modelo = Licencia;

    if (!Modelo) {
      return interaction.reply({
        content: "❌ Tipo de documento no reconocido.",
        flags: 64
      });
    }

    try {
      // Asegura que la conexión a Mongo esté lista
      if (mongoose.connection.readyState === 0) {
        await mongoose.connect(process.env.MONGO_URI);
      }

      const eliminado = await Modelo.findOneAndDelete({
        user_id: usuario.id,
        personaje
      });

      if (!eliminado) {
        return interaction.reply({
          content: `⚠️ No se encontró ningún **${tipoDocumento}** para ${usuario.username} (${personaje}).`,
          flags: 64
        });
      }

      return interaction.reply({
        content: `✅ Documento **${tipoDocumento}** eliminado correctamente para ${usuario.username} (${personaje}).`,
        flags: 64
      });
    } catch (error) {
      console.error("❌ Error al eliminar documento:", error);
      return interaction.reply({
        content: "❌ Hubo un error al eliminar el documento.",
        flags: 64
      });
    }
  }
};
