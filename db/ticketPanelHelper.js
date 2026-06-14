const TicketPanel = require('../Models/TicketPanel');

async function getPanel(guildId) {
    return await TicketPanel.findOne({ guildId });
}

async function savePanel(data) {
    return await TicketPanel.findOneAndUpdate(
        { guildId: data.guildId },
        data,
        {
            upsert: true,
            new: true,
        }
    );
}

async function updatePanel(guildId, updateData) {
    return await TicketPanel.findOneAndUpdate(
        { guildId },
        { $set: updateData },
        { new: true }
    );
}

module.exports = {
    getPanel,
    savePanel,
    updatePanel,
};