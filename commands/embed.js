const {
  SlashCommandBuilder,
  EmbedBuilder,
  ChannelType
} = require("discord.js");

module.exports = {
  data: new SlashCommandBuilder()
    .setName("embed")
    .setDescription("Enviar un embed totalmente personalizable (soporta listas)")
    .addChannelOption(opt =>
      opt.setName("canal")
        .setDescription("Canal donde enviar el embed")
        .addChannelTypes(ChannelType.GuildText)
        .setRequired(false)
    )
    .addStringOption(opt =>
      opt.setName("titulo")
        .setDescription("Título del embed")
        .setRequired(false)
    )
    .addStringOption(opt =>
      opt.setName("descripcion")
        .setDescription("Texto o lista usando '-'")
        .setRequired(false)
    )
    .addStringOption(opt =>
      opt.setName("color")
        .setDescription("Color hexadecimal (ej: #00ff00)")
        .setRequired(false)
    )
    .addStringOption(opt =>
      opt.setName("imagen")
        .setDescription("URL de la imagen")
        .setRequired(false)
    )
    .addStringOption(opt =>
      opt.setName("thumbnail")
        .setDescription("URL de la miniatura")
        .setRequired(false)
    )
    .addStringOption(opt =>
      opt.setName("footer")
        .setDescription("Texto del footer")
        .setRequired(false)
    ),

  async execute(interaction) {
    const canal = interaction.options.getChannel("canal") || interaction.channel;
    const titulo = interaction.options.getString("titulo");
    const descripcion = interaction.options.getString("descripcion");
    const color = interaction.options.getString("color");
    const imagen = interaction.options.getString("imagen");
    const thumbnail = interaction.options.getString("thumbnail");
    const footer = interaction.options.getString("footer");

    const embed = new EmbedBuilder();

    if (titulo) embed.setTitle(titulo);
    if (color) embed.setColor(color);
    if (imagen) embed.setImage(imagen);
    if (thumbnail) embed.setThumbnail(thumbnail);
    if (footer) embed.setFooter({ text: footer });

    if (descripcion) {
      // Procesar listas "-"
      const textoProcesado = descripcion
        .split("\n")
        .map(linea => {
          const l = linea.trim();
          if (l.startsWith("-")) {
            return `• ${l.slice(1).trim()}`;
          }
          return linea;
        })
        .join("\n");

      embed.setDescription(textoProcesado);
    }

    // Evitar embed completamente vacío
    if (
      !titulo &&
      !descripcion &&
      !color &&
      !imagen &&
      !thumbnail &&
      !footer
    ) {
      embed.setDescription("📝 Embed vacío");
    }

    await canal.send({ embeds: [embed] });

    // Confirmación
    if (canal.id !== interaction.channel.id) {
      await interaction.reply({
        content: `✅ Embed enviado a ${canal}`,
        ephemeral: true
      });
    } else {
      await interaction.reply({
        content: "✅ Embed enviado",
        ephemeral: true
      });
    }
  }
};
