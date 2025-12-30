require("dotenv").config();

module.exports = {
  discord: {
    token: process.env.DISCORD_TOKEN,
    clientId: process.env.DISCORD_CLIENT_ID,
    guildId: process.env.DISCORD_GUILD_ID,
  },
  supabase: {
    url: process.env.SUPABASE_URL,
    serviceRoleKey: process.env.SUPABASE_SERVICE_ROLE_KEY,
    anonKey: process.env.SUPABASE_ANON_KEY,
  },
  roles: {
    segundoPersonaje: process.env.ROLE_SEGUNDO_PERSONAJE,
    policia: process.env.ROLE_POLICIA,
    staff: process.env.ROLE_STAFF,
  },
};