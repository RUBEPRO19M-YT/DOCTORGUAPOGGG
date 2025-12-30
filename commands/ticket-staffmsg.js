const {
    SlashCommandBuilder,
    EmbedBuilder,
    PermissionFlagsBits
} = require("discord.js");
const Ticket = require("../Schemas/ticket");

module.exports = {
    data: new SlashCommandBuilder()
        .setName("ticket-staffmsg")
        .setDescription("📋Envia un mensaje interno para el staff dentro del ticket.")
        .addStringOption(option =>
            option
                .setName("mensaje")
                .setDescription("Mensaje solo visible para el Staff.")
                .setRequired(true)
        )
        .setDefaultMemberPermissions(PermissionFlagsBits.ManageMessages),

        async execute(interaction) {
           const embed = new EmbedBuilder()
            .setColor("#f1c40f")
            .setTitle("🔐 Comando Deshabilitado")
            .setDescription(`El comando ha sido deshabilitado por el desarollador`)
            .setTimestamp();
         
            /* async execute(interaction) {
        const msg = interaction.options.getString("mensaje");
        const canal = interaction.channel;

        const ticket = await Ticket.findOne({
            channelId: canal.id,
            status: "Open"
        });

        if (!ticket) {
            return interaction.reply({
                content: "❌ Este canal no es un ticket activo.",
                ephemeral: true
            });
        }

        const embedStaff = new EmbedBuilder()
            .setColor("#8e44ad")
            .setTitle("💬 Mensaje Interno del Staff")
            .setDescription(msg)
            .setFooter({ text: `Escrito por: ${interaction.user.tag}` })
            .setTimestamp();

        await interaction.reply({
            embeds: [embedStaff],
            allowedMentions: { parse: [] }
        });*/
    }  
};
