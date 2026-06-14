const {
    getOrCreateUser
} = require('../db/userHelper');

async function isTicketAdmin(
    userId,
    guildId
) {
    const user =
        await getOrCreateUser(
            userId,
            guildId
        );

    return user.isAdmin === true;
}

module.exports = isTicketAdmin;