const { SlashCommandBuilder, PermissionFlagsBits, MessageFlags } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('removeadmin')
        .setDescription('Removes admin status from a user')
        .addUserOption(option =>
            option
                .setName('user')
                .setDescription('The user to remove admin status from')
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
            true
        );

        if (!targetUserData.isAdmin) {
            return interaction.reply({
                content: ':x: This user is not an admin.',
                flags: MessageFlags.Ephemeral
            });
        }

        await userDataFunctions.ChangeSetting(
            targetUserData,
            'isAdmin',
            false
        );

        return interaction.reply({
            content: `:warning:  ${targetUser.tag} has had their admin status removed`,
            flags: MessageFlags.Ephemeral
        });
    }
};