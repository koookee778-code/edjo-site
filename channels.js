// One entry per channel. Both the setup wizard and the dashboard read this file, so adding a
// channel is one entry here plus its code on the agent side - no page surgery.
// fields: which inputs the wizard asks for that channel.
//   phone       - the agent's own number (WhatsApp)
//   numberType  - dedicated number vs personal number
//   method      - how to link: qr or pairing code
//   botToken    - a Telegram bot token from BotFather
window.EDJO_CHANNELS = [
  {
    id: 'whatsapp',
    name: 'واتساب',
    icon: 'i-chat',
    desc: 'بيرد على الرسايل، ويبعت صور وملفات.',
    fields: ['phone', 'numberType', 'method'],
    ready: true,
  },
  {
    id: 'telegram',
    name: 'تليجرام',
    icon: 'i-send',
    desc: 'بوت من BotFather. بيرد على النصوص والفويس والصور.',
    fields: ['botToken'],
    ready: true,
  },
];
