const {
    SlashCommandBuilder,
    EmbedBuilder,
    MessageFlags
} = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('help')
        .setDescription('Shows all ticket bot commands'),

    async execute(interaction, userData) {

        // -------------------------
        // PUBLIC COMMANDS EMBED
        // -------------------------
        const publicEmbed = new EmbedBuilder()
            .setTitle('🎫 Ticket Bot Help')
            .setColor('Blue')
            .setDescription('Here are all available commands for users:')
            .addFields(
                {
                    name: '/help',
                    value: 'Show this help menu'
                }
            )
            .setFooter({ text: 'Help menu' });

        await interaction.reply({
            embeds: [publicEmbed],
            flags: MessageFlags.Ephemeral
        });

        // -------------------------
        // ADMIN COMMANDS EMBED
        // -------------------------
        if (userData.isAdmin) {

            const adminEmbed = new EmbedBuilder()
                .setTitle('🛠 Admin Commands')
                .setColor('Red')
                .setDescription('Commands only available to ticket admins:')
                .addFields(
                    {
                        name: '/ticketpanelsetup',
                        value: 'Create a new ticket panel (admin only)'
                    },
                    {
                        name: '/editticketpanel',
                        value: 'Edit panel color or footer'
                    },
                    {
                        name: '/ticketuser add/remove',
                        value: 'Add or remove users from a ticket'
                    },
                    {
                        name: 'Ticket Buttons',
                        value: 'Claim, unclaim, close tickets'
                    }
                )
                .setFooter({ text: 'Admin Tools' });

            const developerEmbed = new EmbedBuilder()
                .setTitle(':construction: Developer Commands')
                .setColor('Orange')
                .setDescription('Commands only available to developers (set as admin in the database):')
                .addFields(
                    {
                        name: '/ping',
                        value: 'Check if the bot is online by executing this simple command.'
                    },
                )
                .setFooter({ text: 'Admin Tools' });

            // send second message (admin-only)
            return interaction.followUp({
                embeds: [adminEmbed, developerEmbed],
                flags: MessageFlags.Ephemeral
            });
        }
    }
};