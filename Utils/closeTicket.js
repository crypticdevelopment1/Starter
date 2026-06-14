const {
    EmbedBuilder,
    ActionRowBuilder,
    ButtonBuilder,
    ButtonStyle,
} = require('discord.js');

const buildTicketEmbed = require('../Utils/buildTicketEmbed');

const createTranscript = require('./transcript');

module.exports = async function closeTicket(interaction, ticket, panel) {

    const transcript = await createTranscript(interaction.channel);

    ticket.status = 'closed';
    ticket.closedBy = interaction.user.id;
    ticket.closedAt = new Date();

    await ticket.save();

    const message = await interaction.channel.messages.fetch(ticket.ticketMessageId);

    await message.edit({
        embeds: [buildTicketEmbed(ticket)]
    });

    const logChannel = await interaction.guild.channels.fetch(panel.transcriptChannelId);

    let creator = 'Unknown User';
    let claimer = 'Nobody';
    let closer = interaction.user.tag;

    try {
        const creatorMember = await interaction.guild.members.fetch(ticket.creatorId);
        creator = creatorMember.user.tag;
    } catch { }

    if (ticket.claimedBy) {
        try {
            const claimMember = await interaction.guild.members.fetch(ticket.claimedBy);
            claimer = claimMember.user.tag;
        } catch { }
    }

    const embed = new EmbedBuilder()
        .setTitle('🎫 Ticket Closed')
        .addFields(
            { name: 'Creator', value: creator, inline: true },
            { name: 'Ticket', value: ticket.ticketId, inline: true },
            { name: 'Type', value: ticket.type, inline: true },
            { name: 'Claimed By', value: claimer },
            { name: 'Closed By', value: closer, inline: true }
        )
        .setTimestamp();

    // IMPORTANT: send file FIRST
    const logMessage = await logChannel.send({
        embeds: [embed],
        files: [transcript]
    });

    // 🔥 Discord gives us the file URL here
    const attachment = logMessage.attachments.first();
    const transcriptUrl = attachment?.url;

    const row = new ActionRowBuilder().addComponents(
        new ButtonBuilder()
            .setLabel('📄 Download Transcript')
            .setStyle(ButtonStyle.Link)
            .setURL(transcriptUrl)
    );

    await logMessage.edit({
        components: [row]
    });

    await interaction.reply({
        embeds: [
            new EmbedBuilder()
                .setTitle('🔒 Ticket Closed')
                .setDescription('This ticket will be deleted in 5 seconds.')
                .setColor('Red')
        ]
    });

    setTimeout(async () => {
        try {
            await interaction.channel.delete();
        } catch (err) {
            console.error(err);
        }
    }, 5000);
};