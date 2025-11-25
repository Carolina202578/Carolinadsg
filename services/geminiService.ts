import { GoogleGenAI } from "@google/genai";

const apiKey = process.env.API_KEY || '';
// Initialize the client safely, handling the case where the key might be missing (though it shouldn't be in this env)
const ai = new GoogleGenAI({ apiKey });

export const generateContent = async (promptText: string): Promise<string> => {
  if (!apiKey) {
    return "Error: Clave API no encontrada. Por favor verifica la configuración.";
  }

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: promptText,
    });
    
    return response.text || "No se generó respuesta.";
  } catch (error) {
    console.error("Error calling Gemini API:", error);
    if (error instanceof Error) {
        return `Error: ${error.message}`;
    }
    return "Ocurrió un error inesperado al comunicarse con la IA.";
  }
};