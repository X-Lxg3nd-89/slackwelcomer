import { App } from "@slack/bolt";
import { config } from "dotenv";

config();

const app = new App({
    token: process.env.SLACK_BOT_TOKEN,
    signingSecret: process.env.SLACK_SIGNING_SECRET,
});

(async () => {
    app.event("member_joined_channel", async ({ event, say }) => {
        if (event.channel === process.env.CHANNEL_ID){
            await say(`Hi <@${event.user}>!! Welcome to the channel! Make yourselves comfy :D`)
        }
    });

    app.message(':what:', async ({ message, say }) => {
    // Handle only newly posted messages here
    if (
        message.subtype === undefined ||
        message.subtype === 'bot_message' ||
        message.subtype === 'file_share' ||
        message.subtype === 'thread_broadcast'
    ) {
        await say(`Yep, <@${message.user}> i'm just as confused as you are.`);
    }
    });

    app.message('tinker?', async ({ message, say }) => {
    // Handle only newly posted messages here
    if (
        message.subtype === undefined ||
        message.subtype === 'bot_message' ||
        message.subtype === 'file_share' ||
        message.subtype === 'thread_broadcast'
    ) {
        await say(`Yo i'm here. Watchu need?`);
    }
    });

    app.message('avengers', async ({ message, say }) => {
    // Handle only newly posted messages here
    if (
        message.subtype === undefined ||
        message.subtype === 'bot_message' ||
        message.subtype === 'file_share' ||
        message.subtype === 'thread_broadcast'
    ) {
        await say(` <@${message.user}> - :Doom:sday is out!`);
    }
    });

    app.command('/help', async ({ command, ack, respond }) => {
    // Acknowledge command request
    await ack();

    await respond(`🎵 Never gonna give you up
Never gonna let you down
Never gonna run around and desert you
Never gonna make you cry
Never gonna say goodbye
Never gonna tell a lie and hurt you 🎵`);
    });

    await app.start(process.env.PORT || 3000);

    app.logger.info('Your Slack bot is RUNNING!');
})();

