const { SlashCommandBuilder, EmbedBuilder } = require("discord.js");
const Multa = require("../Schemas/multa");

module.exports = {
  data: new SlashCommandBuilder()
    .setName("ver-multas")
    .setDescription("📋 Ver multas de un usuario")
    .addUserOption(o => o.setName("usuario").setDescription("👤 Usuario").setRequired(true)),
        async execute(interaction) {
           const embed = new EmbedBuilder()
            .setColor("#ff0000ff")
            .setTitle("🔐 Comando En Mantermiento")
            .setDescription(`El comando ha sido deshabilitado por el desarollador con el motivo de labores de manterimiento, Gracias.`)
            .setTimestamp();
         
  /* async execute(interaction) {
    try {
      const usuario = interaction.options.getUser("usuario");

      // Buscar multas en Mongo
      const multas = await Multa.find({ user_id: usuario.id }).sort({ fecha: -1 }).limit(5);

      if (!multas.length) {
        return interaction.reply({
          content: `✅ ${usuario.username} no tiene multas registradas.`,
          ephemeral: true
        });
      }

      const embed = new EmbedBuilder()
        .setTitle(`📋 Multas de ${usuario.username}`)
        .setColor("#ff3333")
        .setFooter({ text: "Sistema Judicial | Girona RP" })
        .setTimestamp();

      multas.forEach(m => {
        embed.addFields({
          name: `🆔 ${m.codigo} | 💰 ${m.monto}€`,
          value: `📜 ${m.motivo}\n👮 Placa: ${m.placa}\n📅 ${m.fecha.toLocaleDateString("es-ES")}\nEstado: ${m.pagada ? "✅ Pagada" : "❌ Pendiente"}`,
          inline: false
        });
      });

      return interaction.reply({ embeds: [embed], ephemeral: true });
    } catch (error) {
      console.error(error);
      return interaction.reply({ content: "❌ Error al mostrar multas.", ephemeral: true });
    } */
  } 
};
