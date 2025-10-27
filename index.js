const { Client, GatewayIntentBits } = require('discord.js');
const client = new Client({ 
    intents: [GatewayIntentBits.Guilds, GatewayIntentBits.GuildMessages, GatewayIntentBits.MessageContent] 
});

// Environment variables (set these in Railway or your host)
const token = process.env.DISCORD_TOKEN;   // Your bot token
const channelId = process.env.CHANNEL_ID;  // Your channel ID

// When bot is ready
client.once('ready', () => {
    console.log(`Logged in as ${client.user.tag}`);
    
    const channel = client.channels.cache.get(channelId);
    if (channel) {
        channel.send("Hey! I am alive and talking 😎");
    }
});

// Simple chat command
client.on('messageCreate', message => {
    if (message.author.bot) return;

    if (message.content.startsWith('!chat')) {
        const userMessage = message.content.slice(6).trim(); // Get the text after "!chat"
        const reply = `You said: "${userMessage}". I’m a bot, so I echo! 😎`;
        message.channel.send(reply);
    }
});

client.login(token);
