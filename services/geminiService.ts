import { GoogleGenAI, Modality, FunctionDeclaration, Type } from "@google/genai";
import { Agent, NewsroomContext, TaskPriority } from "../types";

const apiKey = process.env.API_KEY || '';
const ai = new GoogleGenAI({ apiKey });

// Helper to convert Blob to Base64
async function blobToBase64(blob: Blob): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onloadend = () => {
      const base64String = reader.result as string;
      // Remove data URL prefix (e.g., "data:image/png;base64,")
      const base64Data = base64String.split(',')[1];
      resolve(base64Data);
    };
    reader.onerror = reject;
    reader.readAsDataURL(blob);
  });
}

// 1. Text Agent Execution (Legacy/Core)
export async function executeAgentTask(
  agent: Agent, 
  input: string, 
  context?: NewsroomContext,
  priority: TaskPriority = 'medium'
): Promise<string> {
  if (!apiKey) return "Error: API_KEY is missing.";

  const humanOversightInstruction = context?.humanOversight !== 'none' 
    ? `\nCRITICAL: HUMAN OVERSIGHT MODE IS ENABLED (${context?.humanOversight?.toUpperCase()}). 
       If your task involves publishing content or high-risk decisions, you MUST explicitly state "[AWAITING HUMAN APPROVAL]" at the end of your response.` 
    : '';

  const contextInstruction = context ? `
    OPERATIONAL CONTEXT:
    You are working for: ${context.networkName}
    Newsroom Location: ${context.location}
    Current Program/Show: ${context.programName}
    
    EDITORIAL STYLE GUIDE:
    ${context.styleGuide || "Standard journalistic neutrality."}

    BRAND VOICE:
    ${context.brandVoice || "Neutral and authoritative."}

    GUARDRAILS & SAFETY PROTOCOLS:
    ${context.guardrails || "Adhere to standard broadcast standards and practices."}

    ${humanOversightInstruction}
  ` : '';

  const systemInstruction = `
    You are the "${agent.name}" in an autonomous newsroom.
    TASK PRIORITY: ${priority.toUpperCase()}
    ${contextInstruction}
    Your Role: ${agent.role}
    Your Goal: ${agent.goal}
    Your Constraints: ${agent.constraints || "None"}
    Your Output Format: ${agent.outputFormat}

    STRICTLY adhere to the output format. Do not add conversational filler.
    Return ONLY the requested output.
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: input,
      config: {
        systemInstruction: systemInstruction,
        temperature: 0.7,
      }
    });

    return response.text || "No output generated.";
  } catch (error: any) {
    console.error("Gemini API Error:", error);
    return `Error executing agent task: ${error.message}`;
  }
}

// 2. Video/Image Understanding (gemini-3-pro-preview)
export async function analyzeMedia(file: File, prompt: string, mimeType: string): Promise<string> {
  try {
    const base64Data = await blobToBase64(file);
    const response = await ai.models.generateContent({
      model: 'gemini-3-pro-preview',
      contents: {
        parts: [
          { inlineData: { mimeType: mimeType, data: base64Data } },
          { text: prompt }
        ]
      }
    });
    return response.text || "No analysis generated.";
  } catch (error: any) {
    return `Error analyzing media: ${error.message}`;
  }
}

// 3. Audio Transcription (gemini-2.5-flash)
export async function transcribeAudio(audioBlob: Blob): Promise<string> {
  try {
    const base64Data = await blobToBase64(audioBlob);
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: {
        parts: [
          { inlineData: { mimeType: 'audio/wav', data: base64Data } },
          { text: "Transcribe this audio exactly as spoken." }
        ]
      }
    });
    return response.text || "No transcription generated.";
  } catch (error: any) {
    return `Error transcribing audio: ${error.message}`;
  }
}

// 4. TTS Generation (gemini-2.5-flash-preview-tts)
export async function generateSpeech(text: string): Promise<string | null> {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash-preview-tts",
      contents: { parts: [{ text: text }] },
      config: {
        responseModalities: [Modality.AUDIO],
        speechConfig: {
          voiceConfig: { prebuiltVoiceConfig: { voiceName: 'Kore' } },
        },
      },
    });
    
    // Extract base64 audio data
    const base64Audio = response.candidates?.[0]?.content?.parts?.[0]?.inlineData?.data;
    return base64Audio || null;
  } catch (error: any) {
    console.error("TTS Error:", error);
    return null;
  }
}

// 5. Image Generation (gemini-3-pro-image-preview)
export async function generateImage(prompt: string, size: '1K' | '2K' | '4K'): Promise<string | null> {
  try {
    // gemini-3-pro-image-preview uses generateContent for images
    const response = await ai.models.generateContent({
      model: 'gemini-3-pro-image-preview',
      contents: { parts: [{ text: prompt }] },
      config: {
        imageConfig: {
          aspectRatio: "16:9",
          imageSize: size
        }
      },
    });

    for (const part of response.candidates?.[0]?.content?.parts || []) {
      if (part.inlineData) {
        return `data:image/png;base64,${part.inlineData.data}`;
      }
    }
    return null;
  } catch (error: any) {
    console.error("Image Gen Error:", error);
    return null;
  }
}

// 6. Google Maps Grounding (gemini-2.5-flash)
export async function queryMaps(prompt: string): Promise<{text: string, chunks: any[]}> {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      config: {
        tools: [{ googleMaps: {} }],
      },
    });
    
    const chunks = response.candidates?.[0]?.groundingMetadata?.groundingChunks || [];
    return { text: response.text || "", chunks };
  } catch (error: any) {
    return { text: `Error: ${error.message}`, chunks: [] };
  }
}

// 7. Veo Video Generation (veo-3-fast-generate-preview)
// Requires a separate client instantiation to ensure the key from the selector is used
export async function generateVeoVideo(prompt: string, imageBase64: string | null, aspectRatio: '16:9' | '9:16'): Promise<string | null> {
  try {
    // Check if we need to open the key selector (handled in UI, but defensive check here)
    if ((window as any).aistudio && !(await (window as any).aistudio.hasSelectedApiKey())) {
       throw new Error("Please select a paid API key for Veo.");
    }
    
    // Create new instance to pick up the potentially newly selected key
    const veoAi = new GoogleGenAI({ apiKey: process.env.API_KEY }); 

    let operation;
    const config = {
      numberOfVideos: 1,
      resolution: '720p',
      aspectRatio: aspectRatio
    };

    if (imageBase64) {
      operation = await veoAi.models.generateVideos({
        model: 'veo-3.1-fast-generate-preview',
        prompt: prompt,
        image: {
          imageBytes: imageBase64,
          mimeType: 'image/png', // Assuming PNG for now
        },
        config: config
      });
    } else {
      // Prompt only - Veo fast generate preview might support prompt only, but usually better with image in some contexts.
      // The prompt asks for "upload a photo and then generate a video", so image is mandatory in this UI flow.
      // But if we wanted text-to-video:
      operation = await veoAi.models.generateVideos({
         model: 'veo-3.1-fast-generate-preview',
         prompt: prompt,
         config: config
      });
    }

    // Polling
    while (!operation.done) {
      await new Promise(resolve => setTimeout(resolve, 5000));
      operation = await veoAi.operations.getVideosOperation({ operation: operation });
    }

    const videoUri = operation.response?.generatedVideos?.[0]?.video?.uri;
    if (!videoUri) return null;

    // Fetch the actual bytes
    const videoResponse = await fetch(`${videoUri}&key=${process.env.API_KEY}`);
    const videoBlob = await videoResponse.blob();
    return URL.createObjectURL(videoBlob);

  } catch (error: any) {
    console.error("Veo Error:", error);
    throw error;
  }
}