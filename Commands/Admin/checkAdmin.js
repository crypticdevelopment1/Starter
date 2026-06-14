const { SlashCommandBuilder, PermissionFlagsBits, MessageFlags } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('checkadmin')
        .setDescription('Checks if a user is an admin')
        .addUserOption(option =>
            option.setName('user')
                .setDescription('The user to check for admin status')
                .setRequired(true)
        ),
    async execute(interaction, userData, userDataFunctions) {
        const targetUser = interaction.options.getUser('user');

        const targetUserData = await userDataFunctions.getOrCreateUser(
            targetUser.id,
            interaction.guild.id,
            false
        );
        // Implementation for checking admin rights
        if (interaction.member.permissions.has(PermissionFlagsBits.Administrator)) {

            if (targetUserData.isAdmin) {
                await interaction.reply({ content: `✅ ${targetUser.tag} is an admin.`, flags: MessageFlags.Ephemeral });
                console.log("user: " + targetUserData.userId + " is admin: " + targetUserData.isAdmin);
            } else {
                await interaction.reply({ content: `❌ ${targetUser.tag} is not an admin.`, flags: MessageFlags.Ephemeral });
                console.log("user: " + targetUserData.userId + " is admin: " + targetUserData.isAdmin);
            }
        } else {
            await interaction.reply({ content: ':x: You do not have permission to use this command.', flags: MessageFlags.Ephemeral });
        }
    }
};