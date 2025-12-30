const { SlashCommandBuilder, EmbedBuilder } = require("discord.js");
const mongoose = require("mongoose");
const connectDB = require("../db");
const Dni = require("../Schemas/dni");
const Licencia = require("../Schemas/licencia"); 
require("dotenv").config();

module.exports = {
  data: new SlashCommandBuilder()
    .setName("crear-licencia")
    .setDescription("🔫 Crear Licencia de Armas")
    .addStringOption(o =>
      o.setName("personaje")
        .setDescription("Personaje")
        .setRequired(true)
        .addChoices(
          { name: "Primer Personaje", value: "primer" },
          { name: "Segundo Personaje", value: "segundo" }
        )
    )
    .addBooleanOption(o => o.setName("tipo_a").setDescription("Armas largas").setRequired(true))
    .addBooleanOption(o => o.setName("tipo_b").setDescription("Armas cortas").setRequired(true)),

  async execute(interaction) {
    const userId = interaction.user.id;
    const personaje = interaction.options.getString("personaje");

    // 🔐 Restricción de rol obligatorio
    if (!interaction.member.roles.cache.has(process.env.ARMAS_ROLE_ID)) {
      return interaction.reply({
        content: "❌ No tienes permisos para crear **Licencias de Armas**.",
        flags: 64 
      });
    }

    try {
      // 🔹 Conecta a la DB si no está conectada
      if (mongoose.connection.readyState === 0) await connectDB();

      // 🔹 Verificar si el usuario tiene DNI
      const dni = await Dni.findOne({ user_id: userId, personaje });
      if (!dni) {
        return interaction.reply({
          content: `❌ No puedes crear licencia porque no tienes **DNI en el ${personaje} personaje**.`,
          flags: 64
        });
      }

      // 🔹 Revisar si ya existe una licencia activa
      const existe = await Licencia.findOne({ user_id: userId, personaje, activo: true });
      if (existe) {
        return interaction.reply({
          content: "⚠️ Ya tienes una licencia activa en este personaje.",
          flags: 64
        });
      }

      // 🔹 Crear licencia
      const numeroLicencia = "L-" + Math.floor(100000 + Math.random() * 900000);
      const nueva = await Licencia.create({
        user_id: userId,
        personaje,
        numero: numeroLicencia,
        activo: true,
        tipo_a: interaction.options.getBoolean("tipo_a"),
        tipo_b: interaction.options.getBoolean("tipo_b"),
        creado: new Date(),
        expiracion: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000)
      });

      // 🚨 CORRECCIÓN: Comprobación defensiva para la fecha
      const fechaCaducidad = nueva.expiracion && nueva.expiracion.toLocaleDateString 
          ? nueva.expiracion.toLocaleDateString("es-ES") 
          : "❌ Error de Fecha";

      // 🔹 Crear embed
      const embed = new EmbedBuilder()
        .setTitle(`🔫 Licencia de Armas - ${interaction.user.username}`)
        .setColor("#0099ff")
        .addFields(
          { name: "👥 Personaje", value: personaje, inline: true },
          { name: "📌 Nº Licencia", value: numeroLicencia, inline: true },
          { name: "🆔 DNI", value: dni.numero, inline: true },
          { name: "Tipos", value: `A: ${nueva.tipo_a ? "✅" : "❌"}\nB: ${nueva.tipo_b ? "✅" : "❌"}` },
          { name: "Activo", value: "✅ Sí", inline: true },
          // Usar la variable con la comprobación
          { name: "Caduca", value: fechaCaducidad, inline: true }
        )
        .setFooter({ text: "Sistema Judicial | Madrid RP" })
        .setTimestamp();

      await interaction.reply({ embeds: [embed] });
    } catch (error) {
      console.error("❌ Error al crear la licencia:", error);
      interaction.reply({
        content: "❌ Error al crear la licencia.",
        flags: 64
      });
    }
  }
};