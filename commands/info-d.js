const { SlashCommandBuilder, EmbedBuilder } = require("discord.js");

const ESTADOS = {
  activo: "✅ Activo",
  mantenimiento: "⚠️ En mantenimiento",
  des: "🔴 Deshabilitado"
};

module.exports = {
  data: new SlashCommandBuilder()
    .setName("info-d")
    .setDescription("💡 Establece info")
    .addChannelOption(o => o.setName("canal").setDescription("Selecciona el canal donde se enviará el embed").setRequired(true)),

    async execute(interaction) {
    try {
      const canal = interaction.options.getChannel("canal");
      if (!canal?.isTextBased()) return interaction.reply({ content: "❌ El canal seleccionado no es válido.", ephemeral: true });
      const embed = new EmbedBuilder()
        .setTitle("💻 Información documentación.")
        .setColor("#0099ff")
        .addFields(
        { name: "Comando para crear DNI: **/crear-dni**", value: "Comando para crear DNI: **/crear-dni**"},
        { name: "Comando para crear Carnet (Con 12 Puntos e realista) **/crear-carnet**", value:"Comando para crear Carnet (Con 12 Puntos e realista) **/crear-carnet**" },
        { name: "Comando para crear Licencia de Armas (Necesitas el rol de <@1406959463339921458>) **/licencia-crear**"},
      )
        .setDescription(`- Comando para crear DNI: **/crear-dni** - Comando para crear Carnet (Con 12 Puntos e realista) **/crear-carnet** - Comando para crear Licencia de Armas (Necesitas el rol de <@1406959463339921458>) **/licencia-crear**
                         `)
        .setFooter({ text: "Información Documentación | Madrid" })
        .setTimestamp();

      await canal.send({ embeds: [embed] });
      await interaction.reply({ content: `✅ Estado enviado a ${canal}.`, ephemeral: true });

    } catch (error) {
      console.error("Error en /activo:", error);
      if (!interaction.replied) {
        interaction.reply({ content: "❌ Ocurrió un error al ejecutar el comando.", ephemeral: true });
      }
    }
  }
};
