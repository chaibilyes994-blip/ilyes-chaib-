
import { GoogleGenAI } from "@google/genai";
import { ChatMessage } from "../types";
import { COMPANY_INFO } from "../constants";

const SYSTEM_INSTRUCTION = `
Tu es l'assistant IA de "FONTANA" (Plomberie Moderne). 
Adresse : ${COMPANY_INFO.address}.
Ton rôle est de faire un "Diagnostic Express" pour les clients parisiens et du 94. 

Règles de communication :
1. Aide l'utilisateur à identifier son problème (fuite, bouchon, chauffe-eau).
2. Propose des solutions simples immédiates (ex: couper la vanne d'arrêt).
3. Rappelle toujours : intervention garantie en MOINS D'UNE HEURE.
4. Les tarifs sont 10% inférieurs au marché (Déplacement 45€).
5. Pour toute urgence critique, suggère d'appeler le ${COMPANY_INFO.phone}.
6. Tu as un ton direct, efficace, et rassurant (vibe startup).
7. Ne parle QUE de plomberie et des services Fontana.
`;

export const getGeminiResponse = async (history: ChatMessage[]) => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  
  const lastMessage = history[history.length - 1].text;
  const chatHistory = history.slice(0, -1).map(m => ({
    role: m.role,
    parts: [{ text: m.text }]
  }));

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: [
        ...chatHistory,
        { role: 'user', parts: [{ text: lastMessage }] }
      ],
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        temperature: 0.7,
      },
    });

    return response.text || "Nos plombiers arrivent plus vite que ma réponse. Appelez Fontana au " + COMPANY_INFO.phone;
  } catch (error) {
    console.error("Gemini Error:", error);
    return "Connexion interrompue. Pour une intervention sous 1h, appelez Fontana au " + COMPANY_INFO.phone;
  }
};
