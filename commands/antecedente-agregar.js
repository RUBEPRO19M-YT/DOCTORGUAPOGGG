const { SlashCommandBuilder, EmbedBuilder } = require("discord.js");
const Antecedente = require("../Schemas/antecedente"); // Tu schema Mongoose
const Dni = require("../Schemas/dni"); // 🚨 CORRECCIÓN: Importar Dni para verificar
const Carnet = require("../Schemas/carnet"); // 🚨 CORRECCIÓN: Importar Carnet para retirar puntos
require("dotenv").config();

module.exports = {
  data: new SlashCommandBuilder()
    .setName("antecedente-agregar")
    .setDescription("🚔 Registrar un arresto/antecedente")

    // --- REQUERIDOS ---
    .addUserOption(o => o.setName("usuario").setDescription("👤 Usuario arrestado").setRequired(true))
    .addStringOption(o => o.setName("personaje").setDescription("👥 Selecciona el personaje").setRequired(true)
      .addChoices(
        { name: "Primer Personaje", value: "primer" },
        { name: "Segundo Personaje", value: "segundo" }
      ))
    .addStringOption(o => o.setName("placa").setDescription("🔢 Placa de los oficiales").setRequired(true))
    .addStringOption(o => o.setName("articulos").setDescription("📜 Artículos infringidos").setRequired(true))
    .addIntegerOption(o => o.setName("multa").setDescription("💰 Cantidad de la multa (€)").setRequired(true))
    .addIntegerOption(o => o.setName("fianza").setDescription("💵 Fianza (€)").setRequired(true))

    // --- OPCIONALES ---
    .addIntegerOption(o => o.setName("puntos").setDescription("🏎️ Puntos retirados").setRequired(false))
    .addAttachmentOption(o => o.setName("foto").setDescription("📸 Foto del detenido").setRequired(false))
    .addStringOption(o => o.setName("objetos").setDescription("👜 Objetos requisados").setRequired(false)),

  async execute(interaction) {
    // 🚨 CORRECCIÓN: Reemplazar 'ephemeral: true' por 'flags: 64'
    await interaction.deferReply({ flags: 64 });

    const POLICIA_ROLE_ID = process.env.POLICIA_ROLE_ID;
    const STAFF_ROLE_ID = process.env.STAFF_ROLE_ID;

    // 🚨 CORRECCIÓN: Verificar permisos (solo Policía o Staff)
    if (!interaction.member.roles.cache.has(POLICIA_ROLE_ID) && !interaction.member.roles.cache.has(STAFF_ROLE_ID)) {
      return interaction.editReply({ 
        content: "❌ Solo personal autorizado (Policía/Staff) puede registrar antecedentes."
      });
    }

    try {
      const usuario = interaction.options.getUser("usuario");
      const personaje = interaction.options.getString("personaje");
      const placa = interaction.options.getString("placa");
      const articulos = interaction.options.getString("articulos");
      const multa = interaction.options.getInteger("multa");
      const fianza = interaction.options.getInteger("fianza");
      const puntos = interaction.options.getInteger("puntos") || 0;
      const foto = interaction.options.getAttachment("foto");
      const objetos = interaction.options.getString("objetos");
      
      // 🚨 CORRECCIÓN: Verificar existencia de DNI
      const dniDoc = await Dni.findOne({ user_id: usuario.id, personaje, activo: true });
      if (!dniDoc) {
        return interaction.editReply({
          content: `❌ El usuario **${usuario.username}** no tiene un **DNI activo en el ${personaje} personaje**, no se puede registrar el antecedente.`
        });
      }

      // 🚨 CORRECCIÓN: Lógica para retirar puntos del carnet
      let puntosInfo = `${puntos.toString()} Puntos a registrar.`;
      let carnetUpdated = false;
      let carnetPuntosActuales = null;

      if (puntos > 0) {
        const carnet = await Carnet.findOne({ user_id: usuario.id, personaje, activo: true });

        if (carnet) {
          const puntosRetirados = puntos;
          const nuevosPuntos = Math.max(0, carnet.puntos - puntosRetirados);
          
          carnet.puntos = nuevosPuntos;
          await carnet.save();
          
          carnetUpdated = true;
          carnetPuntosActuales = nuevosPuntos;
          puntosInfo = `**${puntosRetirados} Puntos retirados.** Total actual del carnet: ${nuevosPuntos}`;
        } else {
          puntosInfo += " ⚠️ No se encontró Carnet activo para retirar puntos.";
        }
      }

      // Generar código
      const count = await Antecedente.countDocuments();
      const codigo = `A-${(count + 1).toString().padStart(5, "0")}`;

      // Guardar en DB
      const nuevo = await Antecedente.create({
        codigo,
        user_id: usuario.id,
        personaje,
        placa,
        delito: articulos, // Mapeamos articulos → delito en el schema
        multa,
        fianza,
        puntos,
        objetos: objetos || null,
        foto: foto ? foto.url : null,
        creado: new Date()
      });

      // Crear embed
      const embed = new EmbedBuilder()
        .setTitle(`🚔 Arresto registrado - ${usuario.username}`)
        .setColor("#3333ff")
        .addFields(
          { name: "👤 Nombre del arrestado", value: usuario.username, inline: true },
          { name: "🆔 DNI", value: dniDoc.numero, inline: true }, // 🚨 CORRECCIÓN: Mostrar DNI
          { name: "👥 Personaje", value: personaje, inline: true },
          { name: "👮 Oficiales [Placa]", value: placa, inline: false },
          { name: "📜 Artículos", value: articulos, inline: false },
          { name: "💰 Multa", value: `${multa}€`, inline: true },
          { name: "💵 Fianza", value: `${fianza}€`, inline: true },
          // 🚨 CORRECCIÓN: Campo de puntos con información detallada
          { name: "🏎️ Puntos [Carnet]", value: puntosInfo, inline: false }, 
          { name: "👜 Objetos requisados", value: objetos || "Ninguno", inline: false },
          { name: "📌 Código", value: codigo, inline: false }
        )
        .setFooter({ text: "Sistema Judicial | Madrid RP" })
        .setTimestamp();

      if (foto) embed.setImage(foto.url);

      // Enviar al canal
      const canal = interaction.client.channels.cache.get(process.env.ANTECEDENTES_CHANNEL_ID);
      if (canal) canal.send({ embeds: [embed] });

      // Responder al usuario
      await interaction.editReply({ content: `✅ Arresto registrado con código **${codigo}**` });

    } catch (error) {
      console.error("❌ Error en antecedente-agregar:", error);

      if (!interaction.replied && !interaction.deferred) {
        // 🚨 CORRECCIÓN: Reemplazar 'ephemeral: true' por 'flags: 64'
        await interaction.reply({ content: "❌ Error al registrar el antecedente.", flags: 64 });
      } else {
        await interaction.editReply({ content: "❌ Error al registrar el antecedente. Consulte la consola." });
      }
    }
  }
};