const { SlashCommandBuilder, EmbedBuilder } = require("discord.js");
const Valoracion = require("../Schemas/valoracion");

module.exports = {
    data: new SlashCommandBuilder()
        .setName("valorar-staff")
        .setDescription("📋Valora a un miembro del staff")
        .addUserOption(o =>
            o.setName("staff")
                .setDescription("Miembro del staff a valorar")
                .setRequired(true))
        .addIntegerOption(o =>
            o.setName("puntuacion")
                .setDescription("Puntuación del 1 al 10")
                .setMinValue(1)
                .setMaxValue(10)
                .setRequired(true))
        .addStringOption(o =>
            o.setName("comentario")
                .setDescription("Comentario opcional")),

    async execute(interaction) {
        const staff = interaction.options.getUser("staff");
        const puntuacion = interaction.options.getInteger("puntuacion");
        const comentario = interaction.options.getString("comentario") || "Sin comentarios";
        const ROL_PERMITIDO = process.env.ROLE_STAFF;
        const ROL_PERMITIDO2 = process.env.ROLE_STAFF2;

        if (staff.id === interaction.user.id) {
            return interaction.reply({ content: "❌ No puedes valorarte a ti mismo.", ephemeral: true });
        }

        const member = await interaction.guild.members.fetch(staff.id);

        if (!member.roles.cache.has(ROL_PERMITIDO) && !member.roles.cache.has(ROL_PERMITIDO2)) {
            return interaction.reply({
                content: `❌ <@${staff.id}> no tiene el rol permitido.`,
                ephemeral: true
            });
        }

        await Valoracion.create({
            staffId: staff.id,
            puntuacion,
            comentario,
            autorId: interaction.user.id
        });

        const embed = new EmbedBuilder()
            .setTitle("📊 Nueva valoración")
            .setColor("Yellow")
            .addFields(
                { name: "Staff", value: `<@${staff.id}>`, inline: true },
                { name: "Puntuación", value: `${puntuacion}/10 ⭐`, inline: true },
                { name: "Comentario", value: comentario }
            )
            .setFooter({ text: `Valorado por ${interaction.user.username}` })
            .setTimestamp();

        interaction.reply({ embeds: [embed] });
    }
};
