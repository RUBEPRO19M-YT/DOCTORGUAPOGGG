require("dotenv").config();
const { SlashCommandBuilder, EmbedBuilder } = require("discord.js");
const Carnet = require("../Schemas/carnet");
const Dni = require("../Schemas/dni");

module.exports = {
  data: new SlashCommandBuilder()
    .setName("crear-carnet")
    .setDescription("🚗 Crear tu carnet de conducir")
    .addStringOption(o =>
      o.setName("personaje")
        .setDescription("Selecciona el personaje")
        .setRequired(true)
        .addChoices(
          { name: "Primer", value: "primer" },
          { name: "Segundo", value: "segundo" }
        )
    )
    .addBooleanOption(o => o.setName("tipo_a").setDescription("Todoterreno A").setRequired(true))
    .addBooleanOption(o => o.setName("tipo_b").setDescription("Exótico B").setRequired(true))
    .addBooleanOption(o => o.setName("tipo_c").setDescription("Clásico C").setRequired(true))
    .addBooleanOption(o => o.setName("tipo_d").setDescription("Deportivo D").setRequired(true))
    .addBooleanOption(o => o.setName("tipo_e").setDescription("Eléctrico E").setRequired(true)),

  async execute(interaction) {
    const userId = interaction.user.id;
    const personaje = interaction.options.getString("personaje");

    try {
      // Verificar que el usuario tenga DNI en este personaje
      const dni = await Dni.findOne({ user_id: userId, personaje });
      if (!dni) {
        return interaction.reply({
          content: `❌ No puedes crear un carnet porque no tienes **DNI en el ${personaje} personaje**.`,
          ephemeral: true
        });
      }

      const existe = await Carnet.findOne({ user_id: userId, personaje, activo: true });
      if (existe) return interaction.reply({ content: "❌ Ya tienes un carnet activo.", ephemeral: true });

      // Generar número carnet
      const numeroCarnet = "C-" + String(Math.floor(100000 + Math.random() * 900000));

      const carnet = new Carnet({
        user_id: userId,
        personaje,
        numero: numeroCarnet,
        puntos: 12,
        renovacion: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000),
        activo: true,
        tipo_a: interaction.options.getBoolean("tipo_a"),
        tipo_b: interaction.options.getBoolean("tipo_b"),
        tipo_c: interaction.options.getBoolean("tipo_c"),
        tipo_d: interaction.options.getBoolean("tipo_d"),
        tipo_e: interaction.options.getBoolean("tipo_e")
      });

      await carnet.save();

      const embed = new EmbedBuilder()
        .setTitle(`🚗 Carnet de Conducir - ${personaje}`)
        .setColor("#0099ff")
        .addFields(
          { name: "👥 Personaje", value: personaje, inline: true },
          { name: "📌 Número Carnet", value: numeroCarnet, inline: true },
          { name: "🆔 Número DNI", value: dni.numero, inline: true },
          { name: "⭐ Puntos", value: "12", inline: true },
          { name: "⏳ Vence", value: carnet.renovacion.toLocaleDateString("es-ES"), inline: true },
          {
            name: "🚘 Tipos",
            value:
              `A: ${carnet.tipo_a ? "✅" : "❌"}\n` +
              `B: ${carnet.tipo_b ? "✅" : "❌"}\n` +
              `C: ${carnet.tipo_c ? "✅" : "❌"}\n` +
              `D: ${carnet.tipo_d ? "✅" : "❌"}\n` +
              `E: ${carnet.tipo_e ? "✅" : "❌"}`
          }
        )
        .setFooter({ text: "Sistema de Licencias | Madrid RP" })
        .setTimestamp();

      return interaction.reply({ embeds: [embed] });
    } catch (error) {
      console.error(error);
      interaction.reply({ content: "❌ Ocurrió un error al crear el carnet.", ephemeral: true });
    }
  }
};
