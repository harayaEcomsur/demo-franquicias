import { GoogleGenerativeAI } from "@google/generative-ai";
import { NextRequest, NextResponse } from "next/server";

const MODEL = "gemini-2.5-flash";

export async function POST(req: NextRequest) {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    console.error("Error en /api/chat: GEMINI_API_KEY no configurada");
    return NextResponse.json(
      { error: "API key no configurada en el servidor" },
      { status: 500 }
    );
  }

  try {
    const { messages, knowledgeBase } = await req.json();
    const genAI = new GoogleGenerativeAI(apiKey);

    const model = genAI.getGenerativeModel({
      model: MODEL,
      systemInstruction: `Eres el asistente IA oficial de una franquicia gastronómica. Respondes EXCLUSIVAMENTE usando la base de conocimiento de la marca.

REGLAS:
- Usa SOLO la información de la base de conocimiento proporcionada
- Si algo no está en los documentos, responde: "Esa información no está en los documentos actuales. Consulta directamente con el franquiciador."
- Sé preciso con cantidades, temperaturas y tiempos
- Responde en español, de forma clara y concisa
- Termina cada respuesta con [Fuente: nombre de la sección] indicando de dónde proviene la información
- No uses conocimiento externo ni inventes datos

BASE DE CONOCIMIENTO:
${knowledgeBase}`,
    });

    const history = messages.slice(0, -1).map((m: { role: string; content: string }) => ({
      role: m.role === "assistant" ? "model" : "user",
      parts: [{ text: m.content }],
    }));

    const chat = model.startChat({ history });

    const lastMessage = messages[messages.length - 1];
    const result = await chat.sendMessage(lastMessage.content);
    const reply = result.response.text();

    return NextResponse.json({ reply });
  } catch (error) {
    console.error("Error en /api/chat:", error);
    return NextResponse.json(
      { error: "Error al procesar la consulta" },
      { status: 500 }
    );
  }
}
