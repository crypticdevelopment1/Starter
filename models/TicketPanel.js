const mongoose = require('mongoose');

const buttonSchema = new mongoose.Schema({
    label: String,
    emoji: String,
    customId: String,
});

const ticketPanelSchema = new mongoose.Schema({
    guildId: {
        type: String,
        required: true,
        unique: true,
    },

    panelChannelId: {
        type: String,
        required: true,
    },

    panelMessageId: {
        type: String,
        default: null,
    },

    categoryId: {
        type: String,
        required: true,
    },

    transcriptChannelId: {
        type: String,
        required: true,
    },

    title: {
        type: String,
        required: true,
    },

    description: {
        type: String,
        required: true,
    },

    embedColor: {
        type: String,
        default: null,
    },

    panelFooter: {
        type: String,
        default: null,
    },

    buttons: {
        type: [buttonSchema],
        validate: {
            validator: buttons =>
                buttons.length >= 1 && buttons.length <= 5,
            message: 'Must contain between 1 and 5 buttons.',
        },
    },
});

module.exports = mongoose.model('TicketPanel', ticketPanelSchema);