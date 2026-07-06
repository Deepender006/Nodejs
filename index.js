require('dotenv').config();

const { Client, GatewayIntentBits } = require('discord.js');

const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMessages,
    GatewayIntentBits.MessageContent
  ]
});

client.on("messageCreate", (message) => {
  if (message.author.bot) return;

  if (message.content.startsWith("create")) {
    const url = message.content.split("create ")[1];
    message.reply(`Here is your short URL: ${url}`);
  }
});

client.on("interactionCreate", (interaction) => {
  console.log(interaction);
  interaction.reply("Hello, I am a bot!");
});

client.login(process.env.DISCORD_TOKEN);