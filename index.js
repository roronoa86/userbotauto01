require('dotenv').config();
const { Client, GatewayIntentBits } = require('discord.js');
const cron = require('node-cron');

const TOKEN = process.env.DISCORD_TOKEN;
const CHANNEL_ID = process.env.DISCORD_CHANNEL_ID;

if (!TOKEN || !CHANNEL_ID) {
    console.error("Error: DISCORD_TOKEN dan DISCORD_CHANNEL_ID wajib diatur di file .env!");
    process.exit(1);
}

const client = new Client({
    intents: [
        GatewayIntentBits.Guilds,
        GatewayIntentBits.GuildMessages,
        GatewayIntentBits.MessageContent
    ]
});

client.once('ready', () => {
    console.log(`Bot logged in as ${client.user.tag}!`);

    // Menjadwalkan pesan pukul 07:00 WIB
    cron.schedule('0 7 * * *', async () => {
        try {
            const channel = await client.channels.fetch(CHANNEL_ID);
            if (channel) {
                await channel.send("Halo! Ini adalah pesan otomatis dari bot pada pukul 7 pagi WIB.");
                console.log(`Pesan otomatis berhasil dikirim ke channel ${channel.id}`);
            } else {
                console.error(`Channel dengan ID ${CHANNEL_ID} tidak ditemukan.`);
            }
        } catch (error) {
            console.error('Terjadi kesalahan saat mengirim pesan otomatis:', error);
        }
    }, {
        scheduled: true,
        timezone: "Asia/Jakarta"
    });
    
    console.log("Scheduler telah aktif (07:00 WIB).");
});

client.login(TOKEN).catch(err => {
    console.error("Gagal login ke Discord:", err);
});
