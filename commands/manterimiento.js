const { SlashCommandBuilder, EmbedBuilder, PermissionFlagsBits } = require('discord.js');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('mante')
    .setDescription('Anuncia el inicio o fin de un mantenimiento')
    .setDefaultMemberPermissions(PermissionFlagsBits.Administrator)
    .addSubcommand(sub =>
      sub
        .setName('iniciar')
        .setDescription('Anunciar inicio de mantenimiento')
        .addStringOption(opt =>
          opt
            .setName('motivo')
            .setDescription('Motivo del mantenimiento')
            .setRequired(true)
        )
    )
    .addSubcommand(sub =>
      sub
        .setName('finalizar')
        .setDescription('Anunciar fin de mantenimiento')
    ),

  async execute(interaction) {
    const sub = interaction.options.getSubcommand();

    if (sub === 'iniciar') {
      const motivo = interaction.options.getString('motivo');

      const embed = new EmbedBuilder()
        .setTitle('🛠️ Mantenimiento en progreso')
        .setDescription(`**Motivo:** ${motivo}`)
        .setColor('Orange')
        .setFooter({ text: 'El servicio estará temporalmente inactivo' })
        .setTimestamp();

      await interaction.reply({ embeds: [embed] });
    }

    if (sub === 'finalizar') {
      const embed = new EmbedBuilder()
        .setTitle('✅ Mantenimiento finalizado')
        .setDescription('Todos los servicios han sido restaurados correctamente.')
        .setColor('Green')
        .setFooter({ text: 'Gracias por su paciencia' })
        .setTimestamp();

      await interaction.reply({ embeds: [embed] });
    }
  }
};
