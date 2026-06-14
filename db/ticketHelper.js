const Ticket = require('../Models/Ticket');

async function getTicket(ticketId) {
    return await Ticket.findOne({ ticketId });
}

async function getTicketByChannel(channelId) {
    return await Ticket.findOne({ channelId });
}

async function createTicket(data) {
    const ticket = new Ticket(data);
    await ticket.save();

    return ticket;
}

async function claimTicket(ticketId, userId) {
    return await Ticket.findOneAndUpdate(
        { ticketId },
        { claimedBy: userId },
        { new: true }
    );
}

async function unclaimTicket(ticketId) {
    return await Ticket.findOneAndUpdate(
        { ticketId },
        { claimedBy: null },
        { new: true }
    );
}

async function closeTicket(ticketId, closedBy) {
    return await Ticket.findOneAndUpdate(
        { ticketId },
        {
            status: 'closed',
            closedBy,
            closedAt: new Date(),
        },
        { new: true }
    );
}

module.exports = {
    getTicket,
    getTicketByChannel,
    createTicket,
    claimTicket,
    unclaimTicket,
    closeTicket,
};