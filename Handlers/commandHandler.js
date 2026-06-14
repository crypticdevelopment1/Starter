const fs = require('fs');
const path = require('path');
const { Collection } = require('discord.js');

function getFiles(dir) {
    let results = [];
    const files = fs.readdirSync(dir);

    for (const file of files) {
        const filePath = path.join(dir, file);

        if (fs.statSync(filePath).isDirectory()) {
            results = results.concat(getFiles(filePath));
        } else if (file.endsWith('.js')) {
            results.push(filePath);
        }
    }

    return results;
}

module.exports = (client) => {
    client.commands = new Collection();

    const commandFiles = getFiles(
        path.join(__dirname, '../Commands')
    );

    for (const filePath of commandFiles) {
        try {
            const command = require(filePath);

            if (!command.data || !command.execute) {
                console.log(`[COMMAND] ❌ Command missing data/execute: ${filePath}`);
                continue;
            }

            client.commands.set(command.data.name, command);

            console.log(`[COMMAND] ✅ Command loaded: ${command.data.name}`);
        } catch (error) {
            console.log(`[COMMAND]❌ Command load error: ${filePath}`);
            console.error(error);
        }
    }
};