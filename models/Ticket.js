const mongoose = require('mongoose');

const ticketSchema = new mongoose.Schema({
    guildId: {
        type: String,
        required: true,
    },

    ticketId: {
        type: String,
        required: true,
        unique: true,
    },

    channelId: {
        type: String,
        required: true,
    },

    ticketMessageId: {
        type: String,
        default: null
    },

    creatorId: {
        type: String,
        required: true,
    },

    type: {
        type: String,
        required: true,
    },

    claimedBy: {
        type: String,
        default: null,
    },

    status: {
        type: String,
        enum: ['open', 'closed'],
        default: 'open',
    },

    closedBy: {
        type: String,
        default: null,
    },

    createdAt: {
        type: Date,
        default: Date.now,
    },

    closedAt: {
        type: Date,
        default: null,
    },
});

module.exports = mongoose.model('Ticket', ticketSchema);