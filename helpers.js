require('dotenv').config();

function isPolicia(member) {
  const roles = process.env.ROLE_POLICIA.split(",");
  return roles.some(roleId => member.roles.cache.has(roleId.trim()));
}


function isStaff(member) {
  return member.roles.cache.has(process.env.ROLE_STAFF);
}

function canHaveSecondCharacter(member) {
  return member.roles.cache.has(process.env.ROLE_SEGUNDO_PERSONAJE);
}

module.exports = { isPolicia, isStaff, canHaveSecondCharacter };