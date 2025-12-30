const { SlashCommandBuilder, EmbedBuilder } = require("discord.js");
const Valoracion = require("../Schemas/valoracion");

module.exports = {
    data: new SlashCommandBuilder()
        .setName("top-staffs")
        .setDescription("🔝 Muestra el ranking de valoraciones"),

    async execute(interaction, client) {
        const valoraciones = await Valoracion.find();

        if (!valoraciones.length)
            return interaction.reply("📭 No hay valoraciones registradas.");

        const ranking = Object.entries(
            valoraciones.reduce((acc, val) => {
                if (!acc[val.staffId]) acc[val.staffId] = { total: 0, cantidad: 0 };
                acc[val.staffId].total += val.puntuacion;
                acc[val.staffId].cantidad++;
                return acc;
            }, {})
        ).map(([id, d]) => ({
            id,
            media: (d.total / d.cantidad).toFixed(2),
            cantidad: d.cantidad
        })).sort((a, b) => b.media - a.media);

        const embed = new EmbedBuilder()
            .setTitle("🏆 Top Staffs")
            .setColor("Gold")
            .setTimestamp();

        for (let i = 0; i < ranking.length; i++) {
            let user;
            try {
                user = await client.users.fetch(ranking[i].id);
            } catch {
                user = { username: "Usuario desconocido" };
            }

            embed.addFields({
                name: `#${i + 1} - ${user.username}`,
                value: `⭐ Media: **${ranking[i].media}** | 📊 Valoraciones: **${ranking[i].cantidad}**`
            });
        }

        interaction.reply({ embeds: [embed] });
    }
};
