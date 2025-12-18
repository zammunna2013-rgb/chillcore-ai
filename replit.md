# Discord Bot with Groq AI

## Overview
A Discord bot built with Node.js and discord.js that uses Groq's llama-3.1-70b-versatile model to generate AI responses when mentioned.

## Features
- Responds only when @mentioned in a channel
- Uses Groq API for text generation
- Custom personality defined by system instruction
- Bot name: Nova

## Project Structure
- `index.js` - Main bot file with Discord and Groq integration
- `.env` - Environment variables (not committed)
- `.env.example` - Template for environment variables

## Environment Variables
- `DISCORD_TOKEN` - Discord bot token from Discord Developer Portal
- `GROQ_API_KEY` - Groq API key for AI text generation

## Running the Bot
```bash
node index.js
```

## Technical Details
- Discord.js library for Discord API
- Groq SDK for AI text generation
- Model: llama-3.1-70b-versatile
- System instruction defines friendly, concise personality
