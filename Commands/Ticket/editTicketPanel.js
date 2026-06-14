const {
    SlashCommandBuilder,
    MessageFlags,
    EmbedBuilder
} = require('discord.js');

const {
    getPanel,
    updatePanel
} = require('../../db/ticketPanelHelper');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('editticketpanel')
        .setDescription('Edit the ticket panel settings')

        .addStringOption(option =>
            option.setName('type')
                .setDescription('What do you want to edit?')
                .setRequired(true)
                .addChoices(
                    { name: 'Color', value: 'color' },
                    { name: 'Footer', value: 'footer' },
                    { name: 'Title', value: 'title' },
                    { name: 'Description', value: 'description' },
                )
        )

        .addStringOption(option =>
            option.setName('value')
                .setDescription('New value')
                .setRequired(true)
        ),

    async execute(interaction, userData) {

        if (!userData.isAdmin) {
            return interaction.reply({
                content: '❌ You are not a ticket admin.',
                flags: MessageFlags.Ephemeral
            });
        }

        const type = interaction.options.getString('type');
        const value = interaction.options.getString('value');

        const panel = await getPanel(interaction.guild.id);

        if (!panel) {
            return interaction.reply({
                content: '❌ No ticket panel found.',
                flags: MessageFlags.Ephemeral
            });
        }

        // ------------------------
        // UPDATE IN MEMORY
        // ------------------------

        switch (type) {
            case 'color':
                panel.embedColor = value;
                break;

            case 'footer':
                panel.panelFooter = value;
                break;
            case 'title':
                panel.title = value;
                break;
            case 'description':
                panel.description = value;
                break;
        }

        // ------------------------
        // SAVE TO DATABASE (IMPORTANT PART)
        // ------------------------

        await updatePanel(panel.guildId, {
            embedColor: panel.embedColor,
            panelFooter: panel.panelFooter,
            title: panel.title,
            description: panel.description,
            categoryId: panel.categoryId,
            transcriptChannelId: panel.transcriptChannelId,
            panelChannelId: panel.panelChannelId,
            panelMessageId: panel.panelMessageId,
            buttons: panel.buttons
        });

        // ------------------------
        // UPDATE DISCORD MESSAGE
        // ------------------------

        const channel = await interaction.guild.channels.fetch(panel.panelChannelId);
        const message = await channel.messages.fetch(panel.panelMessageId);

        const embed = new EmbedBuilder()
            .setTitle(panel.title)
            .setDescription(panel.description)
            .setColor(panel.embedColor)
            .setFooter({
                text: panel.panelFooter
            });

        await message.edit({
            embeds: [embed]
        });

        return interaction.reply({
            content: `✅ Panel **${type}** updated and saved to database.`,
            flags: MessageFlags.Ephemeral
        });
    }
};