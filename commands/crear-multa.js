require("dotenv").config();
const { SlashCommandBuilder, EmbedBuilder, PermissionFlagsBits } = require("discord.js");
const Multa = require("../Schemas/multa");
const Dni = require("../Schemas/dni");

module.exports = {
  data: new SlashCommandBuilder()
    .setName("crear-multa")
    .setDescription("💸 Crear una multa para un jugador")
    .addUserOption(o =>
      o.setName("usuario")
        .setDescription("Usuario al que multar")
        .setRequired(true)
    )
    .addStringOption(o =>
      o.setName("personaje")
        .setDescription("Personaje")
        .setRequired(true)
        .addChoices(
          { name: "Primer Personaje", value: "primer" },
          { name: "Segundo Personaje", value: "segundo" }
        )
    )
    .addNumberOption(o =>
      o.setName("monto")
        .setDescription("Monto de la multa 💰")
        .setRequired(true)
    )
    .addStringOption(o =>
      o.setName("motivo")
        .setDescription("Motivo de la multa 📜")
        .setRequired(true)
    )
    .addStringOption(o =>
      o.setName("placa")
        .setDescription("Placa del oficial 👮")
        .setRequired(true)
    )
   .addAttachmentOption(o => o.setName("foto").setDescription("📸 Foto del vehículo").setRequired(false)),

  async execute(interaction) {
 /*    const staffRole = interaction.guild.roles.cache.find(r => r.name === "ROLE_STAFF");

    if (!interaction.member.roles.cache.has(staffRole?.id)) {
      return interaction.reply({ content: "❌ No tienes permisos para usar este comando.", ephemeral: true });
    }

    const usuario = interaction.options.getUser("usuario");
    const personaje = interaction.options.getString("personaje");
    const monto = interaction.options.getNumber("monto");
    const motivo = interaction.options.getString("motivo");
    const placa = interaction.options.getString("placa");
    const foto = interaction.options.getString("foto") || null;

    try {
      // 🔎 Comprobamos si tiene DNI en ese personaje
      const dni = await Dni.findOne({ user_id: usuario.id, personaje });
      if (!dni) {
        return interaction.reply({
          content: `❌ El usuario no tiene **DNI en el ${personaje} personaje**, no se puede crear la multa.`,
          ephemeral: true
        });
      }

      // 💾 Guardar multa en la BD
      const nuevaMulta = new Multa({
        user_id: usuario.id,
        personaje,
        monto,
        motivo,
        placa,
        foto
      });

      await nuevaMulta.save();

      // 📄 Embed de confirmación
      const embed = new EmbedBuilder()
        .setTitle("💸 Nueva Multa Registrada")
        .setColor("Red")
        .addFields(
          { name: "👤 Usuario", value: `${usuario.tag}`, inline: true },
          { name: "🆔 DNI", value: dni.numero.toString(), inline: true },
          { name: "👥 Personaje", value: personaje, inline: true },
          { name: "💰 Monto", value: `${monto} €`, inline: true },
          { name: "📜 Motivo", value: motivo, inline: false },
          { name: "👮 Placa", value: placa, inline: true },
          { name: "📌 Código", value: nuevaMulta.codigo, inline: true },
          { name: "📅 Fecha", value: nuevaMulta.fecha.toLocaleDateString("es-ES"), inline: true },
        )
        .setFooter({ text: "Sistema Judicial | Madrid RP" })
        .setTimestamp();

      if (foto) embed.setImage(foto);

      return interaction.reply({ embeds: [embed] });

    } catch (error) {
      console.error(error);
      return interaction.reply({ content: "❌ Error al registrar la multa.", ephemeral: true });
    }*/
  }
};
