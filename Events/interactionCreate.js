const { Events, MessageFlags } = require('discord.js');
const { getOrCreateUser } = require('../db/userHelper');

module.exports = {
    name: Events.InteractionCreate,

    async execute(interaction) {
        try {

            if (interaction.isChatInputCommand()) {

                const command =
                    interaction.client.commands.get(
                        interaction.commandName
                    );

                if (!command) {
                    console.error(
                        `No command matching ${interaction.commandName} was found.`
                    );
                    return;
                }

                const userData =
                    await getOrCreateUser(
                        interaction.user.id,
                        interaction.guild.id,
                        false
                    );

                const userDataFunctions =
                    require('../db/userHelper');

                return command.execute(
                    interaction,
                    userData,
                    userDataFunctions
                );
            }

            if (interaction.isButton()) {

                const handleTicketButtons =
                    require('../Interactions/ticketButtons');

                return handleTicketButtons(
                    interaction
                );
            }

            if (interaction.isModalSubmit()) {

                const handleTicketModal =
                    require('../Interactions/ticketPanelModal');

                return handleTicketModal(
                    interaction
                );
            }

            if (interaction.isModalSubmit() && interaction.customId === 'ticket_panel_setup') {
                await interaction.reply({
                    content: 'Now select embed color:',
                    components: [
                        new ActionRowBuilder().addComponents(
                            new StringSelectMenuBuilder()
                                .setCustomId('embedColor')
                                .setPlaceholder('Select color')
                                .addOptions([
                                    { label: 'Red', value: 'Red' },
                                    { label: 'Green', value: 'Green' },
                                    { label: 'Blue', value: 'Blue' },
                                    { label: 'Yellow', value: 'Yellow' }
                                ])
                        )
                    ],
                    ephemeral: true
                });
            }
            if (interaction.isStringSelectMenu()) {

                if (interaction.customId === 'embedColor') {
                    const color = interaction.values[0];

                    return interaction.update({
                        content: `✅ Selected color: **${color}**`,
                        components: []
                    });
                }
            }

        } catch (error) {

            console.error(error);

            if (
                !interaction.replied &&
                !interaction.deferred
            ) {
                await interaction.reply({
                    content:
                        'There was an error while executing this interaction.',
                    flags: MessageFlags.Ephemeral
                });
            }
        }
    }
};