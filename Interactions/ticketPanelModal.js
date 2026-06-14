const {
    EmbedBuilder,
    ActionRowBuilder,
    ButtonBuilder,
    ButtonStyle,
    MessageFlags
} = require('discord.js');

const {
    savePanel
} = require('../db/ticketPanelHelper');

module.exports =
    async interaction => {

        if (
            interaction.customId !==
            'ticket_panel_setup'
        ) return;

        const title =
            interaction.fields.getTextInputValue(
                'title'
            );

        const description =
            interaction.fields.getTextInputValue(
                'description'
            );

        const categoryId =
            interaction.fields.getTextInputValue(
                'category'
            );

        const transcriptChannelId =
            interaction.fields.getTextInputValue(
                'transcript'
            );

        const panelFooter = "Ticket System | Starter";
        const embedColor = "Blue";

        const buttonLines =
            interaction.fields
                .getTextInputValue(
                    'buttons'
                )
                .split('\n')
                .slice(0, 5);

        const buttons = [];

        const row =
            new ActionRowBuilder();

        for (
            let i = 0;
            i < buttonLines.length;
            i++
        ) {

            const label =
                buttonLines[i].trim();

            if (!label) continue;

            const customId =
                `create_ticket_${i}`;

            buttons.push({
                label,
                customId
            });

            let emoji = '🎫';
            let buttonStyle = ButtonStyle.Primary;

            if (label.toLowerCase().includes('support')) {
                emoji = '🛠️';
                buttonStyle = ButtonStyle.Primary;
            }
            else if (label.toLowerCase().includes('bug')) {
                emoji = '🐛';
                buttonStyle = ButtonStyle.Danger;
            }
            else if (label.toLowerCase().includes('partner')) {
                emoji = '🤝';
                buttonStyle = ButtonStyle.Success;
            }
            else if (label.toLowerCase().includes('report')) {
                emoji = '🚨';
                buttonStyle = ButtonStyle.Danger;
            }
            else if (label.toLowerCase().includes('appeal')) {
                emoji = '⚖️';
                buttonStyle = ButtonStyle.Secondary;
            }
            else {
                emoji = '🎫';
                buttonStyle = ButtonStyle.Primary;
            }

            row.addComponents(
                new ButtonBuilder()
                    .setCustomId(
                        customId
                    )
                    .setLabel(label)
                    .setEmoji(emoji)
                    .setStyle(
                        buttonStyle
                    )
            );
        }

        await savePanel({
            guildId:
                interaction.guild.id,

            panelChannelId:
                interaction.channel.id,

            categoryId,

            transcriptChannelId,

            title,

            description,

            buttons,
            embedColor,
            panelFooter
        });

        const embed =
            new EmbedBuilder()
                .setTitle(title)
                .setDescription(
                    description
                )
                .setColor(embedColor || 'Blue')
                .setFooter({
                    text: panelFooter || 'Ticket System'
                });

        const panelMessage =
            await interaction.channel.send({
                embeds: [embed],
                components: [row]
            });

        const panel =
            await savePanel({
                guildId:
                    interaction.guild.id,

                panelChannelId:
                    interaction.channel.id,

                panelMessageId:
                    panelMessage.id,

                categoryId,

                transcriptChannelId,

                title,

                description,

                buttons,
                panelFooter,
                embedColor,
            });

        await interaction.reply({
            content:
                '✅ Ticket panel created.',
            flags: MessageFlags.Ephemeral
        });
    };