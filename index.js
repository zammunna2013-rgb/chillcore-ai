require('dotenv').config();
const { Client, GatewayIntentBits } = require('discord.js');
const Groq = require('groq-sdk');

const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMessages,
    GatewayIntentBits.MessageContent,
  ],
});

const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY,
});

const SYSTEM_INSTRUCTION = `You are a friendly, helpful, and concise AI assistant named ChillcoreAI for the server CHILLCORE. Always reply briefly and simply.`;

const processedMessages = new Set();

client.once('clientReady', () => {
  console.log(`Logged in as ${client.user.tag}!`);
  console.log(`Bot is ready and listening for mentions.`);
});

client.on('messageCreate', async (message) => {
  if (message.author.bot) return;
  
  if (processedMessages.has(message.id)) return;
  
  const isMentioned = message.mentions.users.has(client.user.id);
  if (!isMentioned) return;

  processedMessages.add(message.id);
  setTimeout(() => processedMessages.delete(message.id), 60000);

  const userMessage = message.content.replace(/<@!?\d+>/g, '').trim();

  if (!userMessage) {
    await message.reply("Hello! How can I help you today?");
    return;
  }

  try {
    await message.channel.sendTyping();

    const chatCompletion = await groq.chat.completions.create({
      messages: [
        {
          role: 'system',
          content: SYSTEM_INSTRUCTION,
        },
        {
          role: 'user',
          content: userMessage,
        },
      ],
      model: 'llama-3.3-70b-versatile',
      temperature: 0.7,
      max_tokens: 1024,
    });

    const reply = chatCompletion.choices[0]?.message?.content || "I'm sorry, I couldn't generate a response.";

    await message.reply(reply);
  } catch (error) {
    console.error('Error generating response:', error);
    await message.reply("Sorry, I encountered an error while processing your request.");
  }
});

client.on('error', (error) => {
  console.error('Discord client error:', error);
});

client.login(process.env.DISCORD_TOKEN);
