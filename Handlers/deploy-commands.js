const fs = require('fs');
const path = require('path');
const { REST, Routes } = require('discord.js');
const { token, ClientID } = require('../config.json');

console.log("🚀 Deploy script started");
process.on('uncaughtException', console.error);
process.on('unhandledRejection', console.error);

function getCommandFiles(dir) {
    let results = [];

    const files = fs.readdirSync(dir);

    for (const file of files) {
        const filePath = path.join(dir, file);
        const stat = fs.statSync(filePath);

        if (stat.isDirectory()) {
            results = results.concat(getCommandFiles(filePath));
        } else if (file.endsWith('.js')) {
            results.push(filePath);
        }
    }

    return results;
}

const commands = [];

for (const filePath of getCommandFiles(path.join(__dirname, '../Commands'))) {
    const command = require(filePath);

    if ('data' in command) {
        commands.push(command.data.toJSON());
    }
}

const rest = new REST().setToken(token);

(async () => {
    try {
        console.log(`Refreshing ${commands.length} commands...`);

        await rest.put(
            Routes.applicationCommands(ClientID),
            { body: commands }
        );

        console.log('Successfully registered commands.');
    } catch (error) {
        console.error(error);
    }
})();