const discordTranscripts = require('discord-html-transcripts');

async function createTranscript(channel) {
    return await discordTranscripts.createTranscript(channel, {
        returnType: 'attachment',
        filename: `${channel.name}.html`
    });
}

module.exports = createTranscript;