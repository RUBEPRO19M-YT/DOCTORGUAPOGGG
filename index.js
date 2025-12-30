require("dotenv").config();
console.log("DISCORD_TOKEN =", process.env.DISCORD_TOKEN);
console.log("CLIENT_ID =", process.env.CLIENT_ID);
console.log("GUILD_ID =", process.env.GUILD_ID);
console.log("STAFF_ROLE_ID =", process.env.STAFF_ROLE_ID);
console.log("MODMAIL_CATEGORY_ID =", process.env.MODMAIL_CATEGORY_ID);
console.log("LICENSE_KEY =", process.env.LICENSE_KEY);
const fs = require("fs");
const path = require("path");
const {
  Client,
  GatewayIntentBits,
  Collection,
  REST,
  Routes,
  Events,
  ChannelType,
  EmbedBuilder,
  PermissionFlagsBits,
  Partials
} = require("discord.js");

const connectDB = require("./db");
const Ticket = require("./Schemas/ticket");
const License = require("./Schemas/license");

// --- VARIABLES DE ENTORNO ---
const TOKEN = process.env.DISCORD_TOKEN;
const CLIENT_ID = process.env.CLIENT_ID;
const GUILD_ID = process.env.GUILD_ID;
const STAFF_ROLE_ID = process.env.STAFF_ROLE_ID;
const MODMAIL_CATEGORY_ID = process.env.MODMAIL_CATEGORY_ID;

if (!TOKEN || !CLIENT_ID || !GUILD_ID || !STAFF_ROLE_ID || !MODMAIL_CATEGORY_ID || !process.env.LICENSE_KEY) {
  console.error("❌ Faltan variables de entorno. Revisa DISCORD_TOKEN, CLIENT_ID, GUILD_ID, STAFF_ROLE_ID, MODMAIL_CATEGORY_ID y LICENSE_KEY");
  process.exit(1);
}

// --- CLIENTE DISCORD ---
const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMembers,
    GatewayIntentBits.GuildMessages,
    GatewayIntentBits.DirectMessages,
    GatewayIntentBits.MessageContent
  ],
  partials: [Partials.Channel, Partials.Message, Partials.User, Partials.GuildMember]
});

client.commands = new Collection();

// --- CARGA COMANDOS ---
const commands = [];
const commandsPath = path.join(__dirname, "commands");
if (fs.existsSync(commandsPath)) {
  const commandFiles = fs.readdirSync(commandsPath).filter(file => file.endsWith(".js"));
  for (const file of commandFiles) {
    const filePath = path.join(commandsPath, file);
    const command = require(filePath);
    if ("data" in command && "execute" in command) {
      client.commands.set(command.data.name, command);
      commands.push(command.data.toJSON());
    } else {
      console.warn(`⚠️ El comando ${file} no tiene "data" o "execute"`);
    }
  }
}

// --- FUNCION CHEQUEO LICENCIA ---
async function checkLicense(guildId) {
  try {
    let license = await License.findOne({ guildId, licenseKey: process.env.LICENSE_KEY });
    if (!license) {
      license = new License({
        guildId,
        licenseKey: process.env.LICENSE_KEY,
        isActive: true
      });
      await license.save();
    }
    if (!license.isActive) return { valid: false, reason: license.reason || "Licencia desactivada" };
    if (license.expiresAt && license.expiresAt < new Date()) return { valid: false, reason: "Licencia expirada" };
    return { valid: true };
  } catch (err) {
    console.error("❌ Error revisando licencia:", err);
    return { valid: false, reason: "Licencia Expirada - Error Interno" };
  }
}

// --- INICIALIZACION ---
(async () => {
  try {
    await connectDB();
    console.log("✅ Conectado a MongoDB con Mongoose");

    const rest = new REST({ version: "10" }).setToken(TOKEN);
    console.log("⏳ Registrando comandos en el guild...");
    await rest.put(Routes.applicationGuildCommands(CLIENT_ID, GUILD_ID), { body: commands });
    console.log("✅ Comandos registrados correctamente.");

    client.login(TOKEN);
  } catch (err) {
    console.error("❌ Error al iniciar el bot:", err);
    process.exit(1);
  }
})();

// --- READY ---
client.once("ready", () => {
  console.log(`🤖 Bot conectado como ${client.user.tag}`);
});

// --- EVENTO GUILD MEMBER ADD: BIENVENIDA Y AUTOROLE ---
client.on("guildMemberAdd", async member => {
  console.log(`🔹 Nuevo miembro detectado: ${member.user.tag}`);

  try {
    // -----------------------
    // 1️⃣ Autorole
    // -----------------------
    const roleId = process.env.AUTOROLE_ID;
    if (roleId) {
      const role = member.guild.roles.cache.get(roleId) || await member.guild.roles.fetch(roleId).catch(() => null);
      if (role) {
        await member.roles.add(role).catch(err => console.error(`❌ No se pudo asignar el rol a ${member.user.tag}:`, err));
        console.log(`✅ Rol asignado a ${member.user.tag}`);
      } else {
        console.warn(`⚠️ No se encontró el rol con ID ${roleId}`);
      }
    }

    // -----------------------
    // 2️⃣ Canal de bienvenida
    // -----------------------
    const welcomeChannelId = process.env.WELCOME_CHANNEL_ID;
    const verificacionID = process.env.VERIFICACION_ID;
    const verificacionCID = process.env.VERIFICACION_CID;

    if (!welcomeChannelId || !verificacionID || !verificacionCID) {
      console.warn("⚠️ Variables de entorno de bienvenida no definidas.");
      return;
    }

    const channel = await member.guild.channels.fetch(welcomeChannelId).catch(() => null);
    if (!channel || !channel.isTextBased()) {
      console.warn(`⚠️ El canal de bienvenida no es válido o no es de texto`);
      return;
    }

    // -----------------------
    // 3️⃣ Embed de bienvenida
    // -----------------------
    const embed = new EmbedBuilder()
   /*    .setThumbnail("")
      .setImage("") */
      .setAuthor({ name: "Bienvenidas 🎄| Barcelona RP | 🥥ERLC🥥 |", iconURL: "https://media.discordapp.net/attachments/1412188681665642566/1453715474063036578/BARCELONA_GG.png?ex=694e7589&is=694d2409&hm=c59d24f81403b09198638668c4eb5fd1408c24eeb01b551889a6c4288848b7ff&=&format=webp&quality=lossless&width=784&height=923" })
      .setTitle("¡Bienvenido al servidor de 🎄| Barcelona RP | 🥥ERLC🥥 |!")
      .setDescription(`Hola <@${member.id}> 👋, ¡nos alegra tenerte aquí!\nPara verificarse acude al canal <#${verificacionID}>. Información sobre como verificarse en <#${verificacionCID}>`)
      .setColor("#00FF00")
      .setFooter({ text: `Usuario: ${member.user.tag}` })
      .setTimestamp();
      

    // Intentamos enviar el embed
    try {
      await channel.send({ embeds: [embed] });
      console.log(`✅ Embed de bienvenida enviado a ${member.user.tag}`);
    } catch (embedError) {
      console.warn(`⚠️ No se pudo enviar embed, intentando mensaje simple:`, embedError);

      // Fallback a mensaje de texto simple
      await channel.send(`Hola <@${member.id}> 👋, ¡bienvenido al servidor de 🎄| Barcelona RP | 🥥ERLC🥥 |!`);
      console.log(`✅ Mensaje simple enviado a ${member.user.tag}`);
    }

  } catch (err) {
    console.error("❌ Error al dar la bienvenida o autorole:", err);
  }
});
// --- EVENTO GUILD MEMBER REMOVE: DESPEDIDA ---
client.on("guildMemberRemove", async member => {
  console.log(`🔻 Miembro salió del servidor: ${member.user.tag}`);

  try {
    // -----------------------
    // 1️⃣ Canal de despedida
    // -----------------------
    const goodbyeChannelId = process.env.GOODBYE_CHANNEL_ID;

    if (!goodbyeChannelId) {
      console.warn("⚠️ Variable de entorno GOODBYE_CHANNEL_ID no definida.");
      return;
    }

    const channel = await member.guild.channels.fetch(goodbyeChannelId).catch(() => null);
    if (!channel || !channel.isTextBased()) {
      console.warn("⚠️ El canal de despedida no es válido o no es de texto.");
      return;
    }

    // -----------------------
    // 2️⃣ Embed de despedida
    // -----------------------
    const embed = new EmbedBuilder()
      .setAuthor({
        name: "Despedidas 🎄| Barcelona RP | 🥥ERLC🥥 |",
        iconURL: "https://media.discordapp.net/attachments/1412188894061002843/1451326137451024424/LOGOMADESP.png"
      })
      .setTitle("👋 Un miembro ha salido del servidor")
      .setDescription(`El usuario **${member.user.tag}** ha abandonado el servidor.\nEsperamos volver a verte pronto 💙`)
      .setColor("#FF0000")
      .setFooter({ text: `ID: ${member.id}` })
      .setTimestamp();

    // -----------------------
    // 3️⃣ Enviar mensaje
    // -----------------------
    try {
      await channel.send({ embeds: [embed] });
      console.log(`✅ Embed de despedida enviado: ${member.user.tag}`);
    } catch (embedError) {
      console.warn("⚠️ No se pudo enviar el embed, enviando mensaje simple:", embedError);
      await channel.send(`👋 **${member.user.tag}** ha salido del servidor.`);
    }

  } catch (err) {
    console.error("❌ Error al enviar la despedida:", err);
  }
});

// --- INTERACCIONES ---
client.on(Events.InteractionCreate, async interaction => {
  if (!interaction.isChatInputCommand()) return;

  const licenseCheck = await checkLicense(interaction.guildId);
  if (!licenseCheck.valid) {
    return interaction.reply({ content: `❌ Sistema deshabilitado.\nMotivo: ${licenseCheck.reason}`, ephemeral: true });
  }

  const command = client.commands.get(interaction.commandName);
  if (!command) return;

  try {
    await command.execute(interaction, client);
  } catch (error) {
    console.error(error);
    return interaction.reply({ content: "❌ Ocurrió un error al ejecutar el comando.", ephemeral: true });
  }
});

// --- MODMAIL LOGICA ---
client.on("messageCreate", async message => {
  if (message.author?.bot) return;

  const guild = await client.guilds.fetch(GUILD_ID).catch(() => null);
  if (!guild) return;

  const licenseCheck = await checkLicense(guild.id);
  if (!licenseCheck.valid) {
    if (message.channel.type === ChannelType.DM) {
      return message.author.send(`❌ Sistema deshabilitado.\nMotivo: ${licenseCheck.reason}`);
    }
    return;
  }

  // --- DM DEL USUARIO ---
  if (message.channel.type === ChannelType.DM) {
    const user = message.author;
    await guild.roles.fetch().catch(() => {});
    await guild.channels.fetch().catch(() => {});

    const staffRole = guild.roles.cache.get(STAFF_ROLE_ID) || await guild.roles.fetch(STAFF_ROLE_ID).catch(() => null);
    const category = guild.channels.cache.get(MODMAIL_CATEGORY_ID) || await guild.channels.fetch(MODMAIL_CATEGORY_ID).catch(() => null);

    if (!staffRole || !category) {
      return user.send("⚠️ Error: El bot no está configurado correctamente. Contacta al staff.");
    }

    let ticketData = await Ticket.findOne({ userId: user.id, status: "Open" }).catch(() => null);

    // CREAR NUEVO TICKET
    if (!ticketData) {
      try {
        const channelName = `dm-${user.username.toLowerCase().replace(/[^a-z0-9]/g, "")}`;
        const overwrites = [
          { id: guild.id, deny: [PermissionFlagsBits.ViewChannel] },
          { id: staffRole.id, allow: [PermissionFlagsBits.ViewChannel, PermissionFlagsBits.SendMessages, PermissionFlagsBits.ReadMessageHistory] },
          { id: client.user.id, allow: [PermissionFlagsBits.ViewChannel, PermissionFlagsBits.SendMessages, PermissionFlagsBits.ReadMessageHistory] }
        ];

        const channel = await guild.channels.create({
          name: channelName,
          type: ChannelType.GuildText,
          parent: category.id,
          permissionOverwrites: overwrites
        });

        ticketData = new Ticket({
          guildId: GUILD_ID,
          channelId: channel.id,
          userId: user.id,
          status: "Open",
          staffInvolved: []
        });
        await ticketData.save();

        const initialEmbed = new EmbedBuilder()
          .setAuthor({ name: user.tag, iconURL: user.displayAvatarURL() })
          .setDescription(`**Mensaje inicial:**\n${message.content || "_(sin contenido)_"} `)
          .setColor("#3498db")
          .setFooter({ text: "Responde aquí para contestar al usuario." })
          .setTimestamp();

        const files = [];
        if (message.attachments.size > 0) {
          message.attachments.forEach(att => files.push({ attachment: att.url, name: att.name || "adjunto" }));
        }

        await channel.send({ content: `${staffRole.toString()} ¡Nuevo ModMail!`, embeds: [initialEmbed], files });
        await user.send("✅ **Ticket abierto.** Hemos notificado al Staff. Te responderemos por este DM.");
      } catch (err) {
        console.error("❌ Error creando ticket:", err);
        await user.send("⚠️ El sistema esta deshabilitado, contacte con el creador del bot.");
      }

      return;
    }

    // REENVIAR MENSAJE A TICKET EXISTENTE
    const channel = guild.channels.cache.get(ticketData.channelId) || await guild.channels.fetch(ticketData.channelId).catch(() => null);
    if (channel) {
      const forwardedEmbed = new EmbedBuilder()
        .setAuthor({ name: user.tag, iconURL: user.displayAvatarURL() })
        .setDescription(message.content || "_(sin contenido)_")
        .setColor("#2ecc71")
        .setTimestamp();

      const files = [];
      if (message.attachments.size > 0) {
        message.attachments.forEach(att => files.push({ attachment: att.url, name: att.name || "adjunto" }));
      }

      await channel.send({ embeds: [forwardedEmbed], files });
    } else {
      ticketData.status = "Closed";
      await ticketData.save();
      await user.send("⚠️ El canal de tu ticket fue eliminado. Se cerró tu ticket automáticamente.");
    }
  }

  // --- MENSAJE DEL STAFF ---
  if (message.channel.type === ChannelType.GuildText && message.channel.parentId === MODMAIL_CATEGORY_ID) {
    const ticketData = await Ticket.findOne({ channelId: message.channel.id, status: "Open" });
    if (!ticketData) return;

    let targetUser;
    try { targetUser = await client.users.fetch(ticketData.userId); } catch { return; }

    const replyEmbed = new EmbedBuilder()
      .setAuthor({ name: message.member?.displayName || message.author.tag, iconURL: message.author.displayAvatarURL() })
      .setDescription(message.content || "_(sin contenido)_")
      .setColor("#e67e22")
      .setFooter({ text: "Respuesta del Staff. Envía un DM para continuar." })
      .setTimestamp();

    const files = [];
    if (message.attachments.size > 0) {
      message.attachments.forEach(att => files.push({ attachment: att.url, name: att.name || "adjunto" }));
    }

    await targetUser.send({ embeds: [replyEmbed], files }).catch(() => message.channel.send(`❌ No se pudo enviar la respuesta al usuario.`));

    if (!ticketData.staffInvolved.includes(message.author.id)) {
      ticketData.staffInvolved.push(message.author.id);
      await ticketData.save();
    }

    await message.delete().catch(() => {});
  }
});
