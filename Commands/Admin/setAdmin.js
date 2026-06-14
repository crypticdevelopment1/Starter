const { SlashCommandBuilder, PermissionFlagsBits, MessageFlags } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('setadmin')
        .setDescription('Sets a user as an admin')
        .addUserOption(option =>
            option
                .setName('user')
                .setDescription('The user to set as admin')
                .setRequired(true)
        ),

    async execute(interaction, userData, userDataFunctions) {
        if (!interaction.member.permissions.has(PermissionFlagsBits.Administrator)) {
            return interaction.reply({
                content: ':x: You do not have permission to use this command.',
                flags: MessageFlags.Ephemeral
            });
        }

        const targetUser = interaction.options.getUser('user');

        const targetUserData = await userDataFunctions.getOrCreateUser(
            targetUser.id,
            interaction.guild.id,
            false
        );

        if (targetUserData.isAdmin) {
            return interaction.reply({
                content: ':x: This user is already an admin.',
                flags: MessageFlags.Ephemeral
            });
        }

        await userDataFunctions.ChangeSetting(
            targetUserData,
            'isAdmin',
            true
        );

        return interaction.reply({
            content: `✅ ${targetUser.tag} has been set as an admin.`,
            flags: MessageFlags.Ephemeral
        });
    }
};