const {
    ChannelType,
    PermissionFlagsBits,
    EmbedBuilder,
    ActionRowBuilder,
    ButtonBuilder,
    ButtonStyle
} = require('discord.js');

const Ticket =
    require('../Models/Ticket');

const User =
    require('../Models/User');

const generateTicketId =
    require('./generateTicketId');

async function createTicket(
    guild,
    creator,
    categoryId,
    type
) {

    let ticketId;

    while (true) {

        ticketId =
            generateTicketId();

        const existing =
            await Ticket.findOne({
                ticketId
            });

        if (!existing) break;
    }

    const admins =
        await User.find({
            serverId: guild.id,
            isAdmin: true
        });

    const permissions = [
        {
            id:
                guild.roles.everyone.id,
            deny: [
                PermissionFlagsBits.ViewChannel
            ]
        },

        {
            id: creator.id,
            allow: [
                PermissionFlagsBits.ViewChannel,
                PermissionFlagsBits.SendMessages,
                PermissionFlagsBits.ReadMessageHistory
            ]
        }
    ];

    console.log(admins);
    for (const admin of admins) {

        if (admin.userId === creator.id)
            continue;

        try {

            const member =
                await guild.members.fetch(
                    admin.userId
                );

            if (!member) continue;

            permissions.push({
                id: member.id,
                allow: [
                    PermissionFlagsBits.ViewChannel,
                    PermissionFlagsBits.SendMessages,
                    PermissionFlagsBits.ReadMessageHistory
                ]
            });

        } catch {
            console.log(
                `Skipping invalid admin ${admin.userId}`
            );
        }
    }

    console.log('Permissions:', permissions);

    console.log('Category ID:', categoryId);

    const category = guild.channels.cache.get(categoryId);

    console.log('Category:', category?.name);

    const channel =
        await guild.channels.create({
            name:
                `${type
                    .toLowerCase()
                    .replaceAll(' ', '-')}-${ticketId}`,

            type:
                ChannelType.GuildText,

            parent:
                categoryId,

            permissionOverwrites:
                permissions
        });

    const buildTicketEmbed = require('./buildTicketEmbed');

    const embed = buildTicketEmbed({
        ticketId,
        type,
        claimedBy: null,
        status: 'open'
    });

    const buttons =
        new ActionRowBuilder()
            .addComponents(
                new ButtonBuilder()
                    .setCustomId(
                        'ticket_claim'
                    )
                    .setLabel(
                        'Claim'
                    )
                    .setStyle(
                        ButtonStyle.Success
                    ),

                new ButtonBuilder()
                    .setCustomId(
                        'ticket_unclaim'
                    )
                    .setLabel(
                        'Unclaim'
                    )
                    .setStyle(
                        ButtonStyle.Secondary
                    ),

                new ButtonBuilder()
                    .setCustomId(
                        'ticket_close'
                    )
                    .setLabel(
                        'Close'
                    )
                    .setStyle(
                        ButtonStyle.Danger
                    )
            );

    const ticketMessage =
        await channel.send({
            embeds: [embed],
            components: [buttons]
        });

    const ticket =
        await Ticket.create({
            guildId:
                guild.id,

            ticketId,

            channelId:
                channel.id,

            ticketMessageId:
                ticketMessage.id,

            creatorId:
                creator.id,

            type
        });

    return ticket;
}

module.exports =
    createTicket;