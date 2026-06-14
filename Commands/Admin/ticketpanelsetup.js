const {
    SlashCommandBuilder,
    ModalBuilder,
    TextInputBuilder,
    TextInputStyle,
    StringSelectMenuBuilder,
    ActionRowBuilder,
    MessageFlags
} = require('discord.js');

module.exports = {

    data: new SlashCommandBuilder()
        .setName('ticketpanelsetup')
        .setDescription(
            'Setup the ticket panel'
        ),

    async execute(
        interaction,
        userData
    ) {

        if (!userData.isAdmin) {

            return interaction.reply({
                content:
                    '❌ You are not a ticket admin.',
                flags: MessageFlags.Ephemeral
            });
        }

        const modal =
            new ModalBuilder()
                .setCustomId(
                    'ticket_panel_setup'
                )
                .setTitle(
                    'Ticket Panel Setup'
                );

        const title =
            new TextInputBuilder()
                .setCustomId('title')
                .setLabel('Panel Title')
                .setStyle(
                    TextInputStyle.Short
                )
                .setRequired(true)
                .setPlaceholder('The title of your ticket panel here.');

        const description =
            new TextInputBuilder()
                .setCustomId(
                    'description'
                )
                .setLabel(
                    'Panel Description'
                )
                .setStyle(
                    TextInputStyle.Paragraph
                )
                .setRequired(true)
                .setPlaceholder('Your ticket panel description here.');

        const category =
            new TextInputBuilder()
                .setCustomId('category')
                .setLabel(
                    'Ticket Category ID'
                )
                .setStyle(
                    TextInputStyle.Short
                )
                .setRequired(true)
                .setPlaceholder('The ID of the category for your tickets to be created in.');

        const transcript =
            new TextInputBuilder()
                .setCustomId(
                    'transcript'
                )
                .setLabel(
                    'Transcript Channel ID'
                )
                .setStyle(
                    TextInputStyle.Short
                )
                .setRequired(true)
                .setPlaceholder('The ID of the channel where ticket transcripts will be sent.');

        const buttons =
            new TextInputBuilder()
                .setCustomId('buttons')
                .setLabel('Button Names (1-5 lines)')
                .setPlaceholder(
                    `Support
Bug Report
Partnership`
                )
                .setStyle(
                    TextInputStyle.Paragraph
                )
                .setRequired(true);

        modal.addComponents(
            new ActionRowBuilder()
                .addComponents(title),

            new ActionRowBuilder()
                .addComponents(
                    description
                ),

            new ActionRowBuilder()
                .addComponents(
                    category
                ),

            new ActionRowBuilder()
                .addComponents(
                    transcript
                ),

            new ActionRowBuilder()
                .addComponents(buttons)
        );

        await interaction.showModal(
            modal
        );
    }

};