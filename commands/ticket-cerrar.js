const {
    SlashCommandBuilder,
    PermissionFlagsBits,
    EmbedBuilder
} = require("discord.js");
const Ticket = require("../Schemas/ticket");

module.exports = {
    data: new SlashCommandBuilder()
        .setName("ticket-cerrar")
        .setDescription("📋Cierra el ticket actual con una razón.")
        .addStringOption(option =>
            option
                .setName("razon")
                .setDescription("Razón del cierre.")
                .setRequired(true)
        )
        .setDefaultMemberPermissions(PermissionFlagsBits.ManageChannels),
    async execute(interaction) {
           const embed = new EmbedBuilder()
            .setColor("#f1c40f")
            .setTitle("🔐 Comando Deshabilitado")
            .setDescription(`El comando ha sido deshabilitado por el desarollador`)
            .setTimestamp();

        await interaction.reply({ embeds: [embed] });
    /* async execute(interaction) {
        const channel = interaction.channel;
        const razon = interaction.options.getString("razon");

        // Ticket en DB
        const ticket = await Ticket.findOne({
            channelId: channel.id,
            status: "Open"
        });

        if (!ticket) {
            return interaction.reply({
                content: "❌ Este canal no es un ticket activo.",
                ephemeral: true
            });
        }

        const user = await interaction.client.users.fetch(ticket.userId).catch(() => null);

        // Embed en el canal del ticket
        const embed = new EmbedBuilder()
            .setColor("#e74c3c")
            .setTitle("🛑 Ticket Cerrado")
            .setDescription(
                `El ticket fue cerrado por **${interaction.user.tag}**.\n\n` +
                `**Razón:**\n> ${razon}`
            )
            .setTimestamp();

        await interaction.reply({ embeds: [embed] });

        // DM al usuario
        if (user) {
            const dm = new EmbedBuilder()
                .setColor("#3498db")
                .setTitle("🎫 Tu Ticket ha sido Cerrado")
                .setDescription(
                    `Un miembro del staff cerró tu ticket en **${interaction.guild.name}**.\n\n` +
                    `**Razón del cierre:**\n> ${razon}\n\n` +
                    `Si necesitas abrir otro ticket, solo envía un mensaje privado al bot.`
                )
                .setTimestamp();

            await user.send({ embeds: [dm] }).catch(() => {});
        }

        // DB → cerrar ticket
        ticket.status = "Closed";
        await ticket.save();

        // Borrar canal en 3 segundos
        setTimeout(() => {
            channel.delete().catch(() => {});
        }, 3000); */
    }
};
