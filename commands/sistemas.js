const { SlashCommandBuilder, EmbedBuilder } = require("discord.js");

const ESTADOS = {
  activo: "✅ Activo",
  mantenimiento: "⚠️ En mantenimiento",
  des: "🔴 Deshabilitado"
};

module.exports = {
  data: new SlashCommandBuilder()
    .setName("sistemas")
    .setDescription("💡 Establece si los sistemas están activos o en mantenimiento")
    .addStringOption(o => o.setName("dnis").setDescription("Estado del sistema DNI's").setRequired(true)
      .addChoices({ name: "Activo ✅", value: "activo" }, { name: "En mantenimiento ⚠️", value: "mantenimiento" }, { name: "Desabilitado ⚠️", value: "des" }))
    .addStringOption(o => o.setName("carnet").setDescription("Estado del sistema Carnet").setRequired(true)
      .addChoices({ name: "Activo ✅", value: "activo" }, { name: "En mantenimiento ⚠️", value: "mantenimiento" }, { name: "Desabilitado ⚠️", value: "des" }))
    .addStringOption(o => o.setName("licenciasarmas").setDescription("Estado del sistema Licencia de Armas").setRequired(true)
      .addChoices({ name: "Activo ✅", value: "activo" }, { name: "En mantenimiento ⚠️", value: "mantenimiento" }, { name: "Desabilitado ⚠️", value: "des" }))
    .addStringOption(o => o.setName("antecedentes").setDescription("Estado del sistema Antecedentes").setRequired(true)
      .addChoices({ name: "Activo ✅", value: "activo" }, { name: "En mantenimiento ⚠️", value: "mantenimiento" }, { name: "Desabilitado ⚠️", value: "des" }))
    .addStringOption(o => o.setName("valoraciones").setDescription("Estado del sistema Valoraciones").setRequired(true)
      .addChoices({ name: "Activo ✅", value: "activo" }, { name: "En mantenimiento ⚠️", value: "mantenimiento" }, { name: "Desabilitado ⚠️", value: "des" }))
    .addStringOption(o => o.setName("sesiones").setDescription("Estado del sistema Sesiones").setRequired(true)
      .addChoices({ name: "Activo ✅", value: "activo" }, { name: "En mantenimiento ⚠️", value: "mantenimiento" }, { name: "Desabilitado ⚠️", value: "des" }))
    .addStringOption(o => o.setName("modmail").setDescription("Estado del sistema de tickets o modmail").setRequired(true)
      .addChoices({ name: "Activo ✅", value: "activo" }, { name: "En mantenimiento ⚠️", value: "mantenimiento" }, { name: "Desabilitado ⚠️", value: "des" }))
    .addStringOption(o => o.setName("bienvenidas").setDescription("Estado del sistema de tickets o modmail").setRequired(true)
      .addChoices({ name: "Activo ✅", value: "activo" }, { name: "En mantenimiento ⚠️", value: "mantenimiento" }, { name: "Desabilitado ⚠️", value: "des" }))
    .addStringOption(o => o.setName("version").setDescription("Versión del bot Gestión").setRequired(true))
    .addChannelOption(o => o.setName("canal").setDescription("Selecciona el canal donde se enviará el embed").setRequired(true)),

    

    async execute(interaction) {
    try {
      const canal = interaction.options.getChannel("canal");
      if (!canal?.isTextBased()) return interaction.reply({ content: "❌ El canal seleccionado no es válido.", ephemeral: true });

      const embed = new EmbedBuilder()
        .setTitle("💻 Estado de los sistemas - Gestión MADRP")
        .setColor("#0099ff")
        .addFields(
          { name: "🆔 DNI", value: ESTADOS[interaction.options.getString("dnis")], inline: true },
          { name: "🚗 Carnet", value: ESTADOS[interaction.options.getString("carnet")], inline: true },
          { name: "🔫 Licencia de Armas", value: ESTADOS[interaction.options.getString("licenciasarmas")], inline: true },
          { name: "📂 Antecedentes", value: ESTADOS[interaction.options.getString("antecedentes")], inline: true },
          { name: "💯 Valoraciones", value: ESTADOS[interaction.options.getString("valoraciones")], inline: true },
          { name: "📋 Sesiones", value: ESTADOS[interaction.options.getString("sesiones")], inline: true },
          { name: "📤 Tickets (MODMAIL)", value: ESTADOS[interaction.options.getString("modmail")], inline: true },
          { name: "👋 Bienvenidas", value: ESTADOS[interaction.options.getString("bienvenidas")], inline: true },
          { name: "🖱️ Versión Bot", value: interaction.options.getString("version"), inline: true },
        )
        .setFooter({ text: "Sistemas Activos | Madrid" })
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
