// BACKEND SERVICE: Groq AI API
// All Groq LLM calls are isolated here — screens never call fetch directly.
import { AI_API_ENDPOINT } from '@env';
import { globalState } from '../config/globalState';

/**
 * Sends user text to Groq and returns { success, message }.
 * Uses the user-provided key from globalState first, then falls back to .env.
 */
export const processWithGroq = async (userText) => {
  const activeKey = (globalState.groqApiKey || '').trim() !== ''
    ? globalState.groqApiKey.trim()
    : (AI_API_ENDPOINT || '').trim();

  if (!activeKey) {
    return {
      success: false,
      message: 'No API key found. Go to Profile → Cloud & AI Integrations to enter your Groq API Key.'
    };
  }

  try {
    const response = await fetch('https://api.groq.com/openai/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${activeKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model: 'llama-3.1-8b-instant',
        messages: [
          {
            role: 'system',
            content:
              'You are a helpful, enthusiastic AI assistant. The user will speak an idea to you. Your job is to capture the essence of their idea and rephrase it into a clean, actionable, or improved thought. Keep it very short, conversational, and direct (max 2 sentences) so it sounds natural when spoken aloud.',
          },
          { role: 'user', content: userText },
        ],
        temperature: 0.7,
        max_tokens: 150,
      }),
    });

    const data = await response.json();

    if (data.choices && data.choices.length > 0) {
      return { success: true, message: data.choices[0].message.content };
    }

    const errMsg = data.error?.message || JSON.stringify(data);
    return { success: false, message: `API Error (${response.status}): ${errMsg}` };
  } catch (error) {
    return { success: false, message: `Network Error: ${error.message}` };
  }
};
