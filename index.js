const { Client, GatewayIntentBits, Events, ActivityType } = require('discord.js');
const mongoose = require('mongoose');
const { token, mongoURI } = require('./config.json');

const { interaction } = require('./Events/interactionCreate');

const client = new Client({
    intents: [GatewayIntentBits.Guilds, GatewayIntentBits.GuildMessages, GatewayIntentBits.GuildMembers, GatewayIntentBits.MessageContent],
});

require('./Handlers/commandHandler')(client);
require('./Handlers/eventHandler')(client);

client.once(Events.ClientReady, (readyClient) => {
    console.log(`✅ Logged in as ${readyClient.user.tag}`);

    readyClient.user.setActivity('with your tickets', { type: ActivityType.Playing });
});

async function serverConnect() {
    try {
        await mongoose.connect(mongoURI);
        console.log('✅ Connected to MongoDB');
    } catch (error) {
        console.error('❌ MongoDB connection error:', error);
    }
}
serverConnect();

client.login(token);