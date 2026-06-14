const {
    SlashCommandBuilder,
    PermissionFlagsBits,
    MessageFlags,
    EmbedBuilder
} = require('discord.js');

const Ticket = require('../../Models/Ticket');
const User = require('../../Models/User');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('ticketuser')
        .setDescription('Add or remove a user from this ticket')

        .addSubcommand(sub =>
            sub
                .setName('add')
                .setDescription('Add a user to the ticket')
                .addUserOption(option =>
                    option.setName('user')
                        .setDescription('User to add')
                        .setRequired(true)
                )
        )

        .addSubcommand(sub =>
            sub
                .setName('remove')
                .setDescription('Remove a user from the ticket')
                .addUserOption(option =>
                    option.setName('user')
                        .setDescription('User to remove')
                        .setRequired(true)
                )
        ),

    async execute(interaction, userData) {

        if (!userData.isAdmin) {
            return interaction.reply({
                content: '❌ You are not a ticket admin.',
                flags: MessageFlags.Ephemeral
            });
        }

        const sub = interaction.options.getSubcommand();
        const target = interaction.options.getUser('user');

        const ticket = await Ticket.findOne({
            channelId: interaction.channel.id
        });

        if (!ticket) {
            return interaction.reply({
                content: '❌ This is not a ticket channel.',
                flags: MessageFlags.Ephemeral
            });
        }

        const channel = interaction.channel;

        // -------------------------
        // ADD USER
        // -------------------------
        if (sub === 'add') {

            // -------------------------------------------------------
            if (target.bot) {
                return interaction.reply({
                    content: "❌ You can't add or remove bots from tickets.",
                    flags: MessageFlags.Ephemeral
                });
            }
            else if (target.id === interaction.user.id) {
                return interaction.reply({
                    content: "❌ You can't modify yourself.",
                    flags: MessageFlags.Ephemeral
                });
            }
            // ------------------------------------------------------
            else {
                await channel.permissionOverwrites.edit(target.id, {
                    ViewChannel: true,
                    SendMessages: true,
                    ReadMessageHistory: true
                });

                const embed = new EmbedBuilder()
                    .setTitle('👤 User Added')
                    .setDescription(`${target} has been added to this ticket.`)
                    .setColor('Green')
                    .setTimestamp();

                return interaction.reply({
                    embeds: [embed]
                });
            }
        }

        // -------------------------
        // REMOVE USER
        // -------------------------
        if (sub === 'remove') {

            // -------------------------------------------------------
            if (target.bot) {
                return interaction.reply({
                    content: "❌ You can't add or remove bots from tickets.",
                    flags: MessageFlags.Ephemeral
                });
            }
            else if (target.id === interaction.user.id) {
                return interaction.reply({
                    content: "❌ You can't modify yourself.",
                    flags: MessageFlags.Ephemeral
                });
            }
            // ------------------------------------------------------
            else {
                await channel.permissionOverwrites.delete(target.id);

                const embed = new EmbedBuilder()
                    .setTitle('👤 User Removed')
                    .setDescription(`${target} has been removed from this ticket.`)
                    .setColor('Red')
                    .setTimestamp();

                return interaction.reply({
                    embeds: [embed]
                });
            }
        }
    }
};