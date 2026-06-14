const buildTicketEmbed = require('./buildTicketEmbed');

module.exports = async function updateTicketEmbed(channel, ticket) {

    const message = await channel.messages.fetch(ticket.ticketMessageId);

    await message.edit({
        embeds: [buildTicketEmbed(ticket)]
    });
};