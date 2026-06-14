const User = require('../models/User');

async function getOrCreateUser(discordId, serverId, isAdmin) {
    let user = await User.findOne({
        userId: discordId,
        serverId: serverId,
    })

    if (!user) {
        user = new User({
            userId: discordId,
            serverId: serverId,
            isAdmin: false,
        });
        await user.save();
    }

    return user
};

async function getUser(discordId, serverId) {
    let user = await User.findOne({
        userId: discordId,
        serverId: serverId,
    })
    return user
};

async function ChangeSetting(user, setting, value) {
    switch (setting) {
        case 'isAdmin':
            user.isAdmin = value;
            break;

        default:
            throw new Error(`Unknown setting: ${setting}`);
    }

    await user.save();
}

module.exports = {
    getOrCreateUser,
    ChangeSetting,
    getUser,
};