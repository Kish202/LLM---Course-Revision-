const OpenAI = require('openai');

const groq = new OpenAI({
  apiKey: process.env.GROQ_API_KEY,
  baseURL: 'https://api.groq.com/openai/v1'
});

const GROQ_MODEL = process.env.GROQ_MODEL || 'qwen/qwen3.8-27b';

module.exports = groq;
module.exports.GROQ_MODEL = GROQ_MODEL;
