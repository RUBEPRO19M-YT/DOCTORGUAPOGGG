const { SlashCommandBuilder } = require("discord.js");
const Carnet = require("../Schemas/carnet");
const config = require('../config');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('deshabilitar-carnet')
    .setDescription('Deshabilita el carnet de un jugador')
    .addUserOption(o => o.setName('jugador').setDescription('Jugador').setRequired(true)),

  async execute(interaction) {
    const roles = interaction.member.roles.cache;
    if (!(roles.has(config.roles.policia) || roles.has(config.roles.staff))) {
      return interaction.reply({ content: "❌ No tienes permiso.", ephemeral: true });
    }

    try {
      const jugador = interaction.options.getUser('jugador');
      const carnet = await Carnet.findOne({ user_id: jugador.id, activo: true });
      if (!carnet) return interaction.reply(`❌ No se encontró carnet activo.`);

      carnet.activo = false;
      await carnet.save();
      interaction.reply(`🚫 Carnet de ${jugador.username} deshabilitado.`);
    } catch (error) {
      console.error(error);
      interaction.reply({ content: "❌ Error al deshabilitar el carnet.", ephemeral: true });
    }
  }
};
