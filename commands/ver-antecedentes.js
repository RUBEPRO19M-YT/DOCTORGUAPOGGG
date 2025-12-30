const { SlashCommandBuilder, EmbedBuilder } = require("discord.js");
// 🚨 CORRECCIÓN: Importar el Schema/Modelo de Mongoose para antecedentes
const Antecedente = require("../Schemas/antecedente"); 
// ⚠️ Nota: Ya no es necesario 'const connectDB = require("../db");'

module.exports = {
  data: new SlashCommandBuilder()
    .setName("ver-antecedentes")
    .setDescription("📂 Ver antecedentes de un usuario")
    .addUserOption(o => o.setName("usuario").setDescription("👤 Usuario a consultar").setRequired(true))
    .addStringOption(o => o.setName("personaje").setDescription("👥 Selecciona el personaje").setRequired(true)
      .addChoices(
        { name: "Primer Personaje", value: "primer" },
        { name: "Segundo Personaje", value: "segundo" }
      )),

  async execute(interaction) {
    const usuario = interaction.options.getUser("usuario");
    const personaje = interaction.options.getString("personaje");

    // 🚨 CORRECCIÓN: Usar el Modelo Antecedente para la búsqueda
    const docs = await Antecedente.find({ user_id: usuario.id, personaje });

    if (!docs.length) {
      // ✅ CORRECCIÓN: Uso de flags: 64 en lugar de ephemeral: true (deprecated)
      return interaction.reply({ content: "✅ No tiene antecedentes registrados.", flags: 64 });
    }

    const embed = new EmbedBuilder()
      .setTitle(`📂 Antecedentes de ${usuario.username} (${personaje})`)
      .setColor("#6600cc")
      .setFooter({ text: "Sistema Judicial | Madrid RP" })
      .setTimestamp();

    docs.forEach(a => {
      embed.addFields({
        name: `🆔 ${a.codigo} | 💰 Multa: ${a.multa}€ | 💵 Fianza: ${a.fianza}€`,
        value: `👮 Placa: ${a.placa}\n📜 Artículos: ${a.articulos}\n🏎️ Puntos: ${a.puntos}\n👜 Objetos: ${a.objetos || "Ninguno"}`
      });
    });

    // ✅ CORRECCIÓN: Uso de flags: 64 en lugar de ephemeral: true (deprecated)
    return interaction.reply({ embeds: [embed], flags: 64 });
  }
};