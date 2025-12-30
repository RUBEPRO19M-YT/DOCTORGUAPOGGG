const {
    SlashCommandBuilder,
    EmbedBuilder
} = require("discord.js");
const Ticket = require("../Schemas/ticket");

module.exports = {
    data: new SlashCommandBuilder()
        .setName("ticket-retirar")
        .setDescription("📋Libera (des-reclama) el ticket actual."),

    async execute(interaction) {
           const embed = new EmbedBuilder()
            .setColor("#f1c40f")
            .setTitle("🔐 Comando Deshabilitado")
            .setDescription(`El comando ha sido deshabilitado por el desarollador`)
            .setTimestamp();

        await interaction.reply({ embeds: [embed] });
        /* const channel = interaction.channel; */

/*        // const ticket = await Ticket.findOne({
            channelId: channel.id,
       //     status: "Open"
       // });

        if (!ticket) {
            return interaction.reply({
                content: "❌ Este canal no corresponde a un ticket activo.",
                ephemeral: true
            });
        }

        if (!ticket.claimedBy) {
            return interaction.reply({
                content: "⚠️ Este ticket no está reclamado.",
                ephemeral: true
            });
        }

        if (ticket.claimedBy !== interaction.user.id) {
            return interaction.reply({
                content: `❌ Este ticket fue reclamado por <@${ticket.claimedBy}>, no por ti.`,
                ephemeral: true
            });
        }

        const oldStaff = ticket.claimedBy;
        ticket.claimedBy = null;
        await ticket.save();

        // Embed al canal
        const embed = new EmbedBuilder()
            .setColor("#f1c40f")
            .setTitle("🔓 Ticket Liberado")
            .setDescription(`**${interaction.user.tag}** ha liberado el ticket.`)
            .setTimestamp();

        await interaction.reply({ embeds: [embed] });

        // Avisar al usuario
        const targetUser = await interaction.client.users.fetch(ticket.userId).catch(() => null);

        if (targetUser) {
            const dm = new EmbedBuilder()
                .setColor("#f1c40f")
                .setTitle("🔔 Atención sobre tu Ticket")
                .setDescription(
                    `El staff **${interaction.user.tag}** ha liberado tu ticket.\n\n` +
                    `Otro miembro del equipo podrá tomarlo en breve.`
                )
                .setTimestamp();

            await targetUser.send({ embeds: [dm] }).catch(() => {});
        } */
    }
};
