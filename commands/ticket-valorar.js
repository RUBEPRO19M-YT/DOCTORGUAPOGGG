const {
    SlashCommandBuilder,
    EmbedBuilder
} = require("discord.js");
const Ticket = require("../Schemas/ticket");

module.exports = {
    data: new SlashCommandBuilder()
        .setName("ticket-valorar")
        .setDescription("Envía al usuario un mensaje para valorar la atención.")
        .addUserOption(option =>
            option
                .setName("usuario")
                .setDescription("Usuario al que va dirigido el mensaje de valoración.")
                .setRequired(true)
        ),
        async execute(interaction) {
           const embed = new EmbedBuilder()
            .setColor("#f1c40f")
            .setTitle("🔐 Comando Deshabilitado")
            .setDescription(`El comando ha sido deshabilitado por el desarollador`)
            .setTimestamp();
         
     /* async execute(interaction) {
        const usuario = interaction.options.getUser("usuario");

        // Buscar si tiene ticket reciente
        const ticket = await Ticket.findOne({
            userId: usuario.id,
            status: "Closed"
        }).sort({ _id: -1 });

 const canalValoracion = interaction.client.channels.cache.get(process.env.VALORACIONES_CHANNEL_ID);

        if (!canalValoracion) {
            return interaction.reply({
                content: "❌ No existe un canal de valoración.",
                ephemeral: true
            });
        }

        const staffList =
            ticket && ticket.staffInvolved.length > 0
                ? ticket.staffInvolved.map(id => `<@${id}>`).join(", ")
                : "Sin datos";

        const embed = new EmbedBuilder()
            .setColor("#9b59b6")
            .setTitle("⭐ ¡Gracias por usar el soporte!")
            .setDescription(
                `Tu ticket ha sido atendido por:\n${staffList}\n\n` +
                `Cuando puedas, valora tu experiencia aquí:\n${canalValoracion}`
            )
            .setTimestamp();

        await usuario.send({ embeds: [embed] }).catch(() => {});

        return interaction.reply({
            content: `📨 Se envió un mensaje de valoración a **${usuario.tag}**.`,
            ephemeral: true
        }); */
    }
};
