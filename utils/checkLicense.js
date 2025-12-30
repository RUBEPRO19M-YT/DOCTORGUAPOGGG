async function checkLicense(guildId) {
  const license = await License.findOne({ guildId });

  if (!license) return { valid: false, reason: "Licencia no encontrada." };
  if (!license.isActive) return { valid: false, reason: license.reason || "Licencia desactivada." };

  if (license.expiresAt && license.expiresAt < new Date()) {
    return { valid: false, reason: "Licencia expirada." };
  }

  return { valid: true };
}
