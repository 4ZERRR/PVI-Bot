// Load token dari .env
require('dotenv').config();

const { Client, GatewayIntentBits } = require('discord.js');

// Buat client bot
const client = new Client({
    intents: [
        GatewayIntentBits.Guilds, 
        GatewayIntentBits.GuildMessages, 
        GatewayIntentBits.MessageContent
    ]
});

// Event: saat bot online
client.once('ready', () => {
    console.log(`✅ Bot sudah online sebagai ${client.user.tag}`);
});

// Event: saat pesan dikirim
client.on('messageCreate', (message) => {
    if (message.author.bot) return; // abaikan pesan bot lain

    if (message.content === '!halo') {
        message.reply('Halo Reza! Aku bot buatanmu 😎');
    }

    if (message.content === '!ping') {
        message.reply('Pong 🏓');
    }
});

// Login pakai token dari environment variable
client.login(process.env.TOKEN);
