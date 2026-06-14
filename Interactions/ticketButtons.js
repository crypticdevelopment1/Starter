const { MessageFlags, EmbedBuilder } = require('discord.js');

const Ticket =
    require('../Models/Ticket');

const {
    getPanel
} = require('../db/ticketPanelHelper');

const createTicket =
    require('../Utils/createTicket');

const isTicketAdmin =
    require('../Utils/isTicketAdmin');

const updateTicketEmbed =
    require('../Utils/updateTicketEmbed');

const buildTicketEmbed = require('../Utils/buildTicketEmbed');
const TicketMessage = require('../Models/Ticket');

module.exports =
    async interaction => {

        const panel =
            await getPanel(
                interaction.guild.id
            );

        if (!panel) return;

        if (
            interaction.customId.startsWith(
                'create_ticket_'
            )
        ) {

            const button =
                panel.buttons.find(
                    b =>
                        b.customId ===
                        interaction.customId
                );

            if (!button) return;

            const existing =
                await Ticket.findOne({
                    guildId:
                        interaction.guild.id,

                    creatorId:
                        interaction.user.id,

                    status:
                        'open'
                });

            if (existing) {
                const embed = new EmbedBuilder()
                    .setTitle(
                        '❌ Existing Ticket'
                    )
                    .setDescription(
                        `You already have an open ticket: <#${existing.channelId}>`
                    )
                    .setColor('Red')

                return interaction.reply({
                    embeds: [
                        embed
                    ],
                    flags: MessageFlags.Ephemeral
                });
            }


            const ticket =
                await createTicket(
                    interaction.guild,
                    interaction.user,
                    panel.categoryId,
                    button.label
                );

            const embed = new EmbedBuilder()
                .setTitle(
                    '✅ Ticket Created'
                )
                .setDescription(
                    `<#${ticket.channelId}>`
                )
                .setColor('Green')

            return interaction.reply({
                embeds: [
                    embed
                ],
                flags: MessageFlags.Ephemeral
            });
        }

        const ticket =
            await Ticket.findOne({
                channelId:
                    interaction.channel.id
            });

        if (!ticket) return;

        const isAdmin =
            await isTicketAdmin(
                interaction.user.id,
                interaction.guild.id
            );

        if (!isAdmin) {
            const embed = new EmbedBuilder()
                .setTitle(
                    '❌ No Permission'
                )
                .setDescription(
                    'You are not a ticket admin.'
                )
                .setColor('Red')

            return interaction.reply({
                embeds: [
                    embed
                ],
                flags: MessageFlags.Ephemeral
            });
        }

        if (
            interaction.customId ===
            'ticket_claim'
        ) {
            if (
                ticket.claimedBy
            ) {
                const embed = new EmbedBuilder()
                    .setTitle(
                        '❌ Already Claimed'
                    )
                    .setDescription(
                        'This ticket is already claimed.'
                    )
                    .setColor('Red')

                return interaction.reply({
                    embeds: [
                        embed
                    ],
                    flags: MessageFlags.Ephemeral
                });
            }

            ticket.claimedBy =
                interaction.user.id;

            await ticket.save();

            const message = await interaction.channel.messages.fetch(ticket.ticketMessageId);

            await message.edit({
                embeds: [buildTicketEmbed(ticket)]
            });

            await updateTicketEmbed(
                interaction.channel,
                ticket,
                interaction.guild
            );

            const claimEmbed = new EmbedBuilder()
                .setTitle(
                    '🎫 Ticket Claimed'
                )
                .setDescription(
                    `This ticket has been claimed by <@${interaction.user.id}>.`
                )
                .setColor('Green')
                .setFooter({
                    text:
                        'Ticket System'
                })
                .setTimestamp();

            return interaction.reply({
                embeds: [claimEmbed],
            });
        }

        if (
            interaction.customId ===
            'ticket_unclaim'
        ) {
            if (
                ticket.claimedBy &&
                ticket.claimedBy === interaction.user.id
            ) {
                ticket.claimedBy =
                    null;

                const message = await interaction.channel.messages.fetch(ticket.ticketMessageId);

                await message.edit({
                    embeds: [buildTicketEmbed(ticket)]
                });

                await ticket.save();

                await updateTicketEmbed(
                    interaction.channel,
                    ticket,
                    interaction.guild
                );
                const unclaimEmbed = new EmbedBuilder()
                    .setTitle(
                        '🎫 Ticket Unclaimed'
                    )
                    .setDescription(
                        `This ticket has been unclaimed by <@${interaction.user.id}>.`
                    )
                    .setColor('Yellow')
                    .setFooter({
                        text:
                            'Ticket System'
                    })
                    .setTimestamp();

                return interaction.reply({
                    embeds: [unclaimEmbed],
                });
            }
            else if (ticket.claimedBy &&
                ticket.claimedBy !== interaction.user.id) {
                const unclaimEmbed = new EmbedBuilder()
                    .setTitle(
                        ':x: Can\'t unclaim'
                    )
                    .setDescription(
                        `This ticket is claimed by <@${ticket.claimedBy}>. Only this person can unclaim the ticket.`
                    )
                    .setColor('Red')
                    .setFooter({
                        text:
                            'Ticket System'
                    })
                    .setTimestamp();

                return interaction.reply({
                    embeds: [unclaimEmbed],
                    flags: MessageFlags.Ephemeral
                });
            }

            if (
                !ticket.claimedBy
            ) {

                const embed = new EmbedBuilder()
                    .setTitle(
                        '❌ Not Claimed'
                    )
                    .setDescription(
                        'This ticket is not claimed.'
                    )
                    .setColor('Red')

                return interaction.reply({
                    embeds: [
                        embed
                    ],
                    flags: MessageFlags.Ephemeral
                });
            }

            ticket.claimedBy =
                null;

            await ticket.save();

            await updateTicketEmbed(
                interaction.channel,
                ticket,
                interaction.guild
            );

            const embed = new EmbedBuilder()
                .setTitle(
                    ':x: Not Claimed'
                )
                .setDescription(
                    'This ticket is not claimed.'
                )
                .setColor('Red')

            return interaction.reply({
                embeds: [
                    embed
                ],
                flags: MessageFlags.Ephemeral
            });
        }

        if (
            interaction.customId ===
            'ticket_close'
        ) {

            if (
                ticket.claimedBy &&
                ticket.claimedBy !== interaction.user.id
            ) {
                const embed = new EmbedBuilder()
                    .setTitle(
                        '❌ Cannot Close'
                    )
                    .setDescription(
                        `Only the admin who claimed this ticket can close it.`
                    )
                    .addFields(
                        { name: 'Claimed by', value: `<@${ticket.claimedBy}>` },
                    )
                    .setColor('Red')

                return interaction.reply({
                    embeds: [
                        embed
                    ],
                    flags: MessageFlags.Ephemeral
                });
            }

            const closeTicket =
                require('../Utils/closeTicket');

            return closeTicket(
                interaction,
                ticket,
                panel
            );
        }
    }