const { SlashCommandBuilder, EmbedBuilder } = require("discord.js");
const License = require("../Schemas/license");

module.exports = {
  data: new SlashCommandBuilder()
    .setName("info")
    .setDescription("Muestra información del bot y la licencia"),

  async execute(interaction) {
    const license = await License.findOne({ guildId: interaction.guildId, licenseKey: process.env.LICENSE_KEY });
    
    const embed = new EmbedBuilder()
      .setTitle("ℹ️ Información del Bot")
      .setColor("#3498db")
      .addFields(
        { name: "Bot", value: interaction.client.user.tag, inline: true },
        { name: "Servidor", value: interaction.guild.name, inline: true },
        { name: "Licencia activa", value: license?.isActive ? "✅ Sí" : "❌ No", inline: true },
        { name: "Motivo / Comentario", value: license?.reason || "Ninguno", inline: false },
        { name: "Válida hasta", value: license?.expiresAt ? license.expiresAt.toISOString() : "Indefinido", inline: true }
      )
      .setTimestamp();

    await interaction.reply({ embeds: [embed], ephemeral: true });
  }
};
