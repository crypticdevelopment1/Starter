const { SlashCommandBuilder, PermissionFlagsBits, MessageFlags } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('clear')
        .setDescription('Clears a specified number of messages from the channel')
        .addIntegerOption(option =>
            option.setName('amount')
                .setDescription('The number of messages to clear (1-100)')
                .setRequired(true)
        ),
    async execute(interaction, userData, userDataFunctions) {
        const targetUserData = await userDataFunctions.getOrCreateUser(
            interaction.user.id,
            interaction.guild.id,
            false
        );
        if (!targetUserData.isAdmin) {
            return interaction.reply({
                content: ':x: You do not have permission to use this command.',
                flags: MessageFlags.Ephemeral
            });
        }
        else {
            const amount = interaction.options.getInteger('amount');

            if (amount < 1 || amount > 100) {
                return interaction.reply({
                    content: ':x: Please provide a number between 1 and 100.',
                    flags: MessageFlags.Ephemeral
                });
            }
            else {
                await interaction.channel.bulkDelete(amount, true)
                    .then(deletedMessages => {
                        interaction.reply({
                            content: `✅ Successfully deleted ${deletedMessages.size} messages.`,
                            flags: MessageFlags.Ephemeral
                        });
                    })
                    .catch(error => {
                        console.error(error);
                        interaction.reply({
                            content: ':x: There was an error trying to clear messages in this channel!',
                            flags: MessageFlags.Ephemeral
                        });
                    });
            }
        }
    }
}
