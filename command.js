require('dotenv').config();

const { REST, Routes } = require('discord.js');

const commands = [
  {
    name: 'create',
    description: 'Creates a short url!'
  }
];

const rest = new REST({ version: '10' }).setToken(process.env.DISCORD_TOKEN);

(async () => {
  try {
    console.log('Started refreshing application (/) commands.');

    await rest.put(
      Routes.applicationCommands('1523354674088902776'),
      { body: commands }
    );

    console.log('Successfully refreshed application (/) commands.');
  } catch (error) {
    console.error(error);
  }
})();