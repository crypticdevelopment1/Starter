const { EmbedBuilder } = require('discord.js');

function buildTicketEmbed(ticket) {

    let status = '🟢 Open';
    let color = 'Green';

    if (ticket.status === 'closed') {
        status = '🔴 Closed';
        color = 'Red';
    }
    else if (ticket.claimedBy) {
        status = '🟡 Claimed';
        color = 'Yellow';
    }

    return new EmbedBuilder()
        .setTitle('🎫 Ticket')
        .addFields(
            {
                name: 'Ticket ID',
                value: ticket.ticketId,
                inline: true
            },
            {
                name: 'Type',
                value: ticket.type,
                inline: true
            },
            {
                name: 'Status',
                value: status,
                inline: true
            },
            {
                name: 'Claimed By',
                value: ticket.claimedBy ? `<@${ticket.claimedBy}>` : 'Nobody'
            }
        )
        .setColor(color)
        .setTimestamp();
}

module.exports = buildTicketEmbed;