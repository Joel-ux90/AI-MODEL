import { GoogleGenAI } from '@google/genai';

// Note: Storing API keys in frontend code is generally not recommended for production.
// This is for demonstration/personal portfolio purposes.
const apiKey = import.meta.env.VITE_GEMINI_API_KEY;

let ai = null;

if (apiKey) {
  try {
    ai = new GoogleGenAI({ apiKey });
  } catch (error) {
    console.error("Failed to initialize Google Gen AI:", error);
  }
}

export const generateAIResponse = async (prompt, history = []) => {
  if (!apiKey || !ai) {
    return "Error: Gemini API Key is missing. Please add your VITE_GEMINI_API_KEY to the .env.local file and restart the development server.";
  }

  try {
    // Format history for the API if needed. For simplicity, we just pass the prompt.
    // In a full implementation, you'd want to maintain conversation state properly.
    // The new SDK uses `ai.models.generateContent`
    
    // Construct context from history if needed, but for simplicity here we just use the prompt
    // A robust implementation would use a chat session
    
    const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: prompt,
    });
    
    return response.text;
  } catch (error) {
    console.error("Error generating AI response:", error);
    return "I'm sorry, I encountered an error while processing your request. Please ensure your API key is valid and you have internet connectivity.";
  }
};
