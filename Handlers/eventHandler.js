const fs = require('fs');
const path = require('path');

module.exports = (client) => {
    const eventsPath = path.join(__dirname, '../Events');
    const eventFiles = fs.readdirSync(eventsPath).filter(f => f.endsWith('.js'));

    for (const file of eventFiles) {
        const filePath = path.join(eventsPath, file);

        try {
            const event = require(filePath);

            if (!event.name || !event.execute) {
                console.log(`[EVENT] ❌ Event missing name/execute: ${file}`);
                continue;
            }

            if (event.once) {
                client.once(event.name, (...args) => event.execute(...args, client));
            } else {
                client.on(event.name, (...args) => event.execute(...args, client));
            }

            console.log(`[EVENT] 📡 Event loaded: ${event.name}`);
        } catch (error) {
            console.log(`[EVENT] ❌ Event load error: ${file}`);
            console.error(error);
        }
    }
};