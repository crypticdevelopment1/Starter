const { SlashCommandBuilder, MessageFlags } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('ping')
        .setDescription('Replies with "Pong!"'),
    async execute(interaction, userData) {
        if (userData.isAdmin) {
            await interaction.reply({
                content: 'Pong!',
                flags: MessageFlags.Ephemeral
            });
        }
        else {
            await interaction.reply({
                content: `:x: You don't have the permission to use this command!`,
                flags: MessageFlags.Ephemeral
            })
        }
    }
}