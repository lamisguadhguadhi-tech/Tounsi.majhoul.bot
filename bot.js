const { default: makeWASocket, useMultiFileAuthState } = require('@whiskeysockets/baileys');

async function startBot() {
  const { state, saveCreds } = await useMultiFileAuthState('auth');

  const sock = makeWASocket({ auth: state });

  sock.ev.on('creds.update', saveCreds);

  sock.ev.on('messages.upsert', async ({ messages }) => {
    const msg = messages[0];
    if (!msg.message || msg.key.fromMe) return;

    const text = msg.message.conversation || '';

    if (text === '/ping') {
      await sock.sendMessage(msg.key.remoteJid, { text: 'Pong! 🐺' });
    }

    if (text === '/menu') {
      await sock.sendMessage(msg.key.remoteJid, {
        text: '🐺 TOUNSI MAJHOUL BOT\n\n/visit\n/help\n/ping'
      });
    }

    if (text === '/visit') {
      await sock.sendMessage(msg.key.remoteJid, { text: 'Welcome! 🐺' });
    }
  });
}

startBot();
