
import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

const sleep = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

/**
 * Generates an image using Gemini with retry logic for 429 (Rate Limit) errors.
 */
export const generatePortfolioImage = async (prompt: string, retries = 3, backoff = 2000): Promise<string> => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash-image',
      contents: {
        parts: [{ text: prompt }]
      },
      config: {
        imageConfig: {
          aspectRatio: "16:9"
        }
      }
    });

    const parts = response.candidates?.[0]?.content?.parts || [];
    for (const part of parts) {
      if (part.inlineData) {
        return `data:image/png;base64,${part.inlineData.data}`;
      }
    }
    throw new Error('No image data in response');
  } catch (error: any) {
    const errorMessage = error?.message || String(error);
    const isRateLimited = 
      errorMessage.includes('429') || 
      errorMessage.includes('RESOURCE_EXHAUSTED') ||
      error?.status === 429 || 
      error?.code === 429;

    if (isRateLimited && retries > 0) {
      console.warn(`Rate limited for prompt: "${prompt.substring(0, 30)}...". Retrying in ${backoff}ms... (${retries} attempts left)`);
      await sleep(backoff);
      // Exponential backoff with a bit of jitter
      const nextBackoff = backoff * 2 + Math.floor(Math.random() * 1000);
      return generatePortfolioImage(prompt, retries - 1, nextBackoff);
    }

    console.error("Image generation failed permanently or max retries reached:", error);
    
    // Fallback: Use high-quality Unsplash source with a stable seed based on the prompt
    const seed = prompt.split(',')[0].replace(/[^a-z0-9]/gi, '-').toLowerCase();
    return `https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?auto=format&fit=crop&q=80&w=1200&sig=${encodeURIComponent(seed)}`;
  }
};
