require('dotenv').config();
const { Client, GatewayIntentBits } = require('discord.js');
const cron = require('node-cron');

const TOKEN = process.env.DISCORD_TOKEN;
const CHANNEL_ID = process.env.DISCORD_CHANNEL_ID; // The channel where the message will be sent

const client = new Client({
    intents: [
        GatewayIntentBits.Guilds,
        GatewayIntentBits.GuildMessages,
        GatewayIntentBits.MessageContent
    ]
});

client.once('ready', () => {
    console.log(`Bot logged in as ${client.user.tag}!`);

    // Schedule the message to be sent every day at 7 AM (07:00)
    // The cron string '0 7 * * *' means:
    // 0 = minute (at minute 0)
    // 7 = hour (at hour 7 AM)
    // * = day of month (every day)
    // * = month (every month)
    // * = day of week (every day of the week)
    cron.schedule('0 7 * * *', async () => {
        try {
            const channel = await client.channels.fetch(CHANNEL_ID);
            if (channel) {
                await channel.send("Halo! Ini adalah pesan otomatis dari bot pada pukul 7 pagi.");
                console.log(`Pesan otomatis berhasil dikirim ke channel ${channel.name}`);
            } else {
                console.error(`Channel dengan ID ${CHANNEL_ID} tidak ditemukan.`);
            }
        } catch (error) {
            console.error('Terjadi kesalahan saat mengirim pesan otomatis:', error);
        }
    }, {
        timezone: "Asia/Jakarta" // Set timezone to ensure correct scheduling
    });

    console.log("Penjadwalan pesan otomatis pada pukul 7 pagi telah dimulai.");
});

client.login(TOKEN)
    .catch(error => console.error("Gagal login ke Discord:", error));

// Handle process termination to ensure graceful shutdown
process.on('SIGINT', () => {
    console.log('Bot sedang dimatikan...');
    client.destroy();
    process.exit(0);
});

process.on('SIGTERM', () => {
    console.log('Bot sedang dimatikan...');
    client.destroy();
    process.exit(0);
});