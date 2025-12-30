require("dotenv").config();
const { SlashCommandBuilder, EmbedBuilder } = require("discord.js");
const Dni = require("../Schemas/dni");

module.exports = {
  data: new SlashCommandBuilder()
    .setName("crear-dni")
    .setDescription("🆔 Crear un DNI")
    .addStringOption(o =>
      o.setName("personaje")
        .setDescription("Primer o Segundo Personaje")
        .setRequired(true)
        .addChoices(
          { name: "Primer Personaje", value: "primer" },
          { name: "Segundo Personaje", value: "segundo" }
        )
    )
    .addStringOption(o => o.setName("nombre").setDescription("Nombre").setRequired(true))
    .addStringOption(o => o.setName("apellidos").setDescription("Apellidos").setRequired(true))
    .addStringOption(o => o.setName("nacionalidad").setDescription("Nacionalidad").setRequired(true))
    .addStringOption(o => o.setName("sexo").setDescription("Sexo").setRequired(true))
    .addStringOption(o => o.setName("fecha_nacimiento").setDescription("Fecha de nacimiento (DD/MM/AAAA)").setRequired(true))
    .addAttachmentOption(o => o.setName("foto").setDescription("Foto del DNI").setRequired(true)),

  async execute(interaction) {
    const personaje = interaction.options.getString("personaje");
    const userId = interaction.user.id;

    // ⚠️ Controlar el segundo PJ
    if (personaje === "segundo") {
      const roleId = process.env.SEGUNDO_PJ_ROLE_ID;
      if (!interaction.member.roles.cache.has(roleId)) {
        return interaction.reply({
          content: "❌ No tienes permiso para crear un **Segundo Personaje**.",
          ephemeral: true
        });
      }
    }

    try {
      const exists = await Dni.findOne({ user_id: userId, personaje });
      if (exists) {
        return interaction.reply({
          content: `⚠️ Ya tienes un DNI en el **${personaje === "primer" ? "Primer" : "Segundo"} Personaje**.`,
          ephemeral: true
        });
      }

      const totalDNIs = await Dni.countDocuments({ user_id: userId });
      if (totalDNIs >= 2) {
        return interaction.reply({
          content: "⚠️ Ya tienes los **dos DNIs permitidos**.",
          ephemeral: true
        });
      }

      const numero = String(Math.floor(100000000 + Math.random() * 900000000));
      const letra = String.fromCharCode(65 + Math.floor(Math.random() * 26));
      const numeroDNI = numero + letra;

      const nuevo = new Dni({
        user_id: userId,
        personaje,
        nombre: interaction.options.getString("nombre"),
        apellidos: interaction.options.getString("apellidos"),
        nacionalidad: interaction.options.getString("nacionalidad"),
        sexo: interaction.options.getString("sexo"),
        fecha_nacimiento: interaction.options.getString("fecha_nacimiento"),
        foto: interaction.options.getAttachment("foto").url,
        numero: numeroDNI
      });

      await nuevo.save();

      const embed = new EmbedBuilder()
        .setTitle("🆔 DNI Creado")
        .setColor("#00aaFF")
        .addFields(
          { name: "👤 Nombre", value: `${nuevo.nombre} ${nuevo.apellidos}`, inline: true },
          { name: "📌 Número", value: numeroDNI, inline: true },
          { name: "⏳ Expira", value: nuevo.expiracion.toLocaleDateString("es-ES"), inline: true }
        )
        .setThumbnail(nuevo.foto)
        .setFooter({ text: "Sistema Judicial | Madrid RP" })
        .setTimestamp();

      return interaction.reply({ embeds: [embed] });
    } catch (err) {
      console.error("❌ Error en /dni-crear:", err);
      return interaction.reply({ content: "❌ Ocurrió un error al crear el DNI.", ephemeral: true });
    }
  }
};
