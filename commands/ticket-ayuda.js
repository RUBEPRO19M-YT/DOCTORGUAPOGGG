const {
    SlashCommandBuilder,
    EmbedBuilder,
    PermissionFlagsBits
} = require("discord.js");

module.exports = {
    data: new SlashCommandBuilder()
        .setName("ticket-help")
        .setDescription("📋 Muestra todos los comandos de staff para gestionar tickets.")
        .setDefaultMemberPermissions(PermissionFlagsBits.ManageChannels),

    async execute(interaction) {
           const embed = new EmbedBuilder()
            .setColor("#f1c40f")
            .setTitle("🔐 Comando Deshabilitado")
            .setDescription(`El comando ha sido deshabilitado por el desarollador`)
            .setTimestamp();

        await interaction.reply({ embeds: [embed] });
/* 
        const embed = new EmbedBuilder()
            .setColor("#1abc9c")
            .setTitle("🎟 Panel de Ayuda — Comandos de Staff")
            .setDescription("Lista completa de comandos del sistema ModMail.")
            .addFields(
                {
                    name: "🟢 /ticket-reclamar",
                    value: "Reclama el ticket actual y notifica al usuario que tu staff tomó su caso.",
                    inline: false
                },
                {
                    name: "🔓 /ticket-quitarreclamacion",
                    value: "Libera el ticket, permitiendo que otro miembro del staff lo reclame. Se informa al usuario.",
                    inline: false
                },
                {
                    name: "🛑 /ticket-cerrar <razón>",
                    value: "Cierra el ticket con una razón obligatoria. Envía un DM al usuario con la explicación.",
                    inline: false
                },
                {
                    name: "💬 /ticket-staffmsg <mensaje>",
                    value: "Envía un mensaje interno que **solo el staff puede ver**, útil para coordinar dentro del ticket.",
                    inline: false
                },
                {
                    name: "⭐ /ticket-valorar <usuario>",
                    value: "Envía un mensaje privado al usuario para valorar la atención recibida y muestra quién lo atendió.",
                    inline: false
                },
                {
                    name: "ℹ️ Notas",
                    value:
                        "- Los comandos solo funcionan dentro de un ticket activo.\n" +
                        "- El usuario nunca recibe mensajes de `/ticket-staffmsg`.\n" +
                        "- `/ticket-reclamar` y `/ticket-quitarreclamacion` siempre envían DM al usuario para mantenerlo informado.",
                    inline: false
                }
            )
            .setFooter({ text: "Sistema ModMail – Panel de ayuda del staff" })
            .setTimestamp();

        await interaction.reply({ embeds: [embed], ephemeral: true });*/
    } 
};
