require('dotenv').config();
const { App } = require('@slack/bolt');

const app = new App({
  token: process.env.SLACK_BOT_TOKEN,
  signingSecret: process.env.SLACK_SIGNING_SECRET,
  socketMode: true,
  appToken: process.env.SLACK_APP_TOKEN,
});

// Log every message received in channels the bot is in
app.message(async ({ message, logger }) => {
  logger.info(`Message received from ${message.user} in ${message.channel}: "${message.text}"`);
});

// Reply when someone types "/hello" as a plain text message
app.message(/^\/hello$/, async ({ message, say }) => {
  await say(`Hi <@${message.user}>! 👋`);
});

// Reply to the /hello slash command (must be created in the Slack app config)
app.command('/hello', async ({ command, ack, say }) => {
  await ack();
  await say(`Hi <@${command.user_id}>! 👋`);
});

(async () => {
  await app.start();
  console.log('⚡️ Slack bot is up and running!');
})();
