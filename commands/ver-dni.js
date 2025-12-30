// commands/ver-dni.js
const { SlashCommandBuilder, EmbedBuilder } = require("discord.js");
const Dni = require("../Schemas/dni");

module.exports = {
  data: new SlashCommandBuilder()
    .setName("ver-dni")
    .setDescription("📑 Ver tu DNI o el de otro usuario")
    .addUserOption(o =>
      o.setName("usuario")
        .setDescription("El usuario cuyo DNI quieres ver")
        .setRequired(true)
    )
    .addStringOption(o =>
      o.setName("personaje")
        .setDescription("Elige el personaje")
        .setRequired(true)
        .addChoices(
          { name: "Primer Personaje", value: "primer" },
          { name: "Segundo Personaje", value: "segundo" }
        )
    ),

  async execute(interaction) {
    const user = interaction.options.getUser("usuario") || interaction.user;
    const personaje = interaction.options.getString("personaje");

    try {
      // Buscar el DNI por user_id y personaje
      const dni = await Dni.findOne({ user_id: user.id, personaje });

      if (!dni) {
        return interaction.reply({
          content: `❌ No se encontró un DNI para ${user.username} en el **${personaje === "primer" ? "Primer" : "Segundo"} Personaje**.`,
          flags: 64
        });
      }

      const embed = new EmbedBuilder()
        .setTitle("🆔 Documento Nacional de Identidad")
        .setColor("#0099ff")
        .addFields(
          { name: "👤 Nombre y Apellidos", value: `${dni.nombre} ${dni.apellidos}`, inline: true },
          { name: "🌍 Nacionalidad", value: dni.nacionalidad, inline: true },
          { name: "⚧ Sexo", value: dni.sexo, inline: true },
          { name: "🎂 Nacimiento", value: dni.fecha_nacimiento, inline: true },
          { name: "⏳ Expira", value: dni.expiracion.toLocaleDateString("es-ES"), inline: true },
          { name: "📌 Número", value: dni.numero, inline: true }
        )
        .setThumbnail(dni.foto)
        .setFooter({ text: "Sistema Judicial | Madrid RP" })
        .setTimestamp();

      return interaction.reply({ embeds: [embed] });

    } catch (err) {
      console.error("❌ Error en /ver-dni:", err);
      return interaction.reply({
        content: "❌ Ocurrió un error al buscar el DNI.",
        flags: 64
      });
    }
  }
};
