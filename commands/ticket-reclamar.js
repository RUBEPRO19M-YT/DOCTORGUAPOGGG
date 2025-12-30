const {
    SlashCommandBuilder,
    EmbedBuilder,
    PermissionFlagsBits
} = require("discord.js");
const Ticket = require("../Schemas/ticket");

module.exports = {
    data: new SlashCommandBuilder()
        .setName("ticket-reclamar")
        .setDescription("Reclama el ticket actual."),
        
    async execute(interaction) {
           const embed = new EmbedBuilder()
            .setColor("#f1c40f")
            .setTitle("🔐 Comando Deshabilitado")
            .setDescription(`El comando ha sido deshabilitado por el desarollador`)
            .setTimestamp();

        await interaction.reply({ embeds: [embed] });
    /* async execute(interaction) {
        const channel = interaction.channel;

        // Buscar ticket en la DB
        const ticket = await Ticket.findOne({ channelId: channel.id, status: "Open" });

        if (!ticket) {
            return interaction.reply({
                content: "❌ Este canal no corresponde a un ticket activo.",
                ephemeral: true
            });
        }

        // Si ya está reclamado
        if (ticket.claimedBy) {
            if (ticket.claimedBy === interaction.user.id) {
                return interaction.reply({
                    content: "⚠️ Ya has reclamado este ticket.",
                    ephemeral: true
                });
            }

            return interaction.reply({
                content: `❌ Este ticket ya fue reclamado por <@${ticket.claimedBy}>.`,
                ephemeral: true
            });
        }

        // Reclamar ticket
        ticket.claimedBy = interaction.user.id;
        await ticket.save();

        // Embed en el canal
        const embed = new EmbedBuilder()
            .setColor("#2ecc71")
            .setTitle("🎟 Ticket Reclamado")
            .setDescription(`El ticket ha sido reclamado por **${interaction.user.tag}**`)
            .setTimestamp();

        await interaction.reply({ embeds: [embed] });

        // Aviso al usuario por DM
        const targetUser = await interaction.client.users.fetch(ticket.userId).catch(() => null);

        if (targetUser) {
            const dm = new EmbedBuilder()
                .setColor("#3498db")
                .setTitle("🛠 Un miembro del equipo tomó tu ticket")
                .setDescription(
                    `El staff **${interaction.user.tag}** ha tomado tu caso.\n\n` +
                    `Pronto te responderá por aquí mismo.\n\n` +
                    `Gracias por tu paciencia.`
                )
                .setTimestamp();

            await targetUser.send({ embeds: [dm] }).catch(() => {});
        }/*  */
    }
};
