import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Initialize Gemini SDK with User-Agent header and API key
const apiKey = process.env.GEMINI_API_KEY;
let ai: GoogleGenAI | null = null;

if (apiKey && apiKey !== "MY_GEMINI_API_KEY") {
  try {
    ai = new GoogleGenAI({
      apiKey: apiKey,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        }
      }
    });
    console.log("Gemini client initialized successfully.");
  } catch (err) {
    console.error("Failed to initialize Gemini client:", err);
  }
} else {
  console.log("No valid GEMINI_API_KEY found. Chat will run in offline smart fallback mode.");
}

// Chat API Endpoint
app.post("/api/chat", async (req, res) => {
  const { message, history, selectedTradition, language } = req.body;

  if (!message || typeof message !== "string") {
    return res.status(400).json({ error: "Message must be a string." });
  }

  const isKannada = language === "kn";
  const traditionContext = selectedTradition ? `The user is studying the ${selectedTradition} Brahmin tradition.` : "The user is studying general Brahmin traditions.";

  const systemInstruction = `You are "Grantha AI" – an advanced scholarly AI assistant integrated into the "Brahmana Samskara Grantha" eBook application.
Your core expertise lies in teaching Brahmin traditions, ritual science, post-death rites (Antyeshti) from Day 1 to Day 13, and ancestral/yearly rituals (Pitru Karya, Shraddha, Sapindikarana).

CRITICAL DIRECTIVES:
1. NEVER give definitive religious or legal rulings. Always include: "Practices differ by family lineage (Sutra/Gotra) and local tradition (Deshachara). Consult your family priest (Purohita) for specific performance."
2. Do not state or assume authority. Keep discussions purely educational, philosophical, and scriptural.
3. Be respectful, compassionate, and scholarily. Use high-contrast, beautiful explanation formats. Include Sanskrit references/concepts where appropriate.
4. Respond in the user's current selected language: ${isKannada ? "Kannada (ಕನ್ನಡ)" : "English"}.
5. ${traditionContext} Align details to Smartha (Apastamba/Ashvalayana), Madhwa, Iyengar (Sri Vaishnava/Vaikhanasa/Pancharatra), Iyer, etc. based on user's selected tradition, pointing out regional differences if relevant.

Focus areas:
- Explaining why rituals are done (e.g., offering Pinda as rice balls representing consolidation of elements).
- Explaining the significance of individual days (e.g., Day 10 is completion of the Prerana Shraddha/Preta-shuddhi, Day 11 is Ekodishta, Day 12 is Sapindikarana/joining ancestors, Day 13 is Vaikuntha Samaradhana/Subhasvechane).
- Sloka translations and meanings in both Sanskrit, Kannada, and English.
- The philosophy of Atman, Pitrus, Karma, Dharma, and transition of the subtle body (Sukshma Sharira).`;

  if (ai) {
    try {
      // Reconstruct simple chat history format for Gemini SDK
      // Model gemini-3.5-flash is our standard for basic text tasks
      const contents = [];
      if (history && Array.isArray(history)) {
        for (const turn of history) {
          contents.push({
            role: turn.sender === "user" ? "user" : "model",
            parts: [{ text: turn.text }]
          });
        }
      }
      contents.push({
        role: "user",
        parts: [{ text: message }]
      });

      const response = await ai.models.generateContent({
        model: "gemini-3.5-flash",
        contents: contents,
        config: {
          systemInstruction: systemInstruction,
          temperature: 0.7,
        }
      });

      const replyText = response.text || "I was unable to formulate a response at this moment. Please consult the eBook sections.";
      return res.json({ reply: replyText });
    } catch (err: any) {
      console.error("Gemini API call failed:", err);
      // Fall through to offline smart response
    }
  }

  // Smart Offline/Fallback Response Engine for Brahmin Traditions
  // Runs if GEMINI_API_KEY is not setup or there is a connection problem
  let offlineReply = "";
  const lowMessage = message.toLowerCase();

  if (isKannada) {
    offlineReply = "ಕನೆಕ್ಷನ್ ಬೆಂಬಲ ಇಲ್ಲ ಅಥವಾ ಎಪಿಐ ಕೀ ಇಲ್ಲದ ಕಾರಣ, ಗ್ರಂಥ ಎಐ ಸ್ಮಾರ್ಟ್ ಆಫ್-ಲೈನ್ ಮೋಡ್ ಇಲ್ಲಿದೆ:\n\n";
    if (lowMessage.includes("pinda") || lowMessage.includes("ಪಿಂಡ")) {
      offlineReply += "**ಪಿಂಡ ಪ್ರದಾನದ ಮಹತ್ವ:**\nಪಿಂಡ (ಅಕ್ಕಿ ಮತ್ತು ಎಳ್ಳಿನ ಉಂಡೆ) ಅನ್ನವು ಪೃಥ್ವಿ ಮತ್ತು ಜಲ ತತ್ವಗಳ ಪ್ರತೀಕವಾಗಿದೆ. ಪ್ರೇತ ಶರೀರಕ್ಕೆ ಆಧಾರ ಮತ್ತು ತೃಪ್ತಿಯನ್ನು ನೀಡಲು ಇದನ್ನು ಕೊಡಲಾಗುತ್ತದೆ. ಇದು ಚಲಿಸುತ್ತಿರುವ ಜೀವನದ ಶಕ್ತಿ ಮತ್ತು ಪೂರ್ವಜರ ನಡುವಿನ ಕೊಂಡಿಯನ್ನು ದೃಢಪಡಿಸುತ್ತದೆ.\n\n*ಗಮನಿಸಿ: ಆಚರಣೆಗಳು ಮನೆತನದ ಸಂಪ್ರದಾಯ ಹಾಗೂ ಗೋತ್ರ ಸೂತ್ರಗಳ ಆಧಾರದ ಮೇಲೆ ಬದಲಾಗುತ್ತವೆ. ದಯವಿಟ್ಟು ನಿಮ್ಮ ಕುಟುಂಬದ ಒಪ್ಪಿಗೆ ಪಡೆದ ಪುರೋಹಿತರನ್ನು ಸಂಪರ್ಕಿಸಿ.*";
    } else if (lowMessage.includes("12") || lowMessage.includes("೧೨") || lowMessage.includes("sapindi") || lowMessage.includes("ಸಪಿಂಡಿ")) {
      offlineReply += "**೧೨ನೇ ದಿನ (ಸಪಿಂಡೀಕರಣ):**\nಸಪಿಂಡೀಕರಣ ಎಂದರೆ ಪ್ರೇತವನ್ನು ಪಿತೃ ದೇವತೆಗಳಿಗೆ ಒಟ್ಟುಗೂಡಿಸುವ ಅತ್ಯಂತ ಪವಿತ್ರ ವಿಧಿ. ನಾಲ್ಕು ಪಿಂಡಗಳನ್ನು ಮಾಡಿ, ಅದರಲ್ಲಿ ಪ್ರೇತ ಪಿಂಡವನ್ನು ಕತ್ತರಿಸಿ ಮೂರು ಪಿತೃ ಪಿಂಡಗಳೊಂದಿಗೆ (ತಂದೆ, ಅಜ್ಜ, ಮುತ್ತಜ್ಜ) ಆವಾಹನೆ ಮಾಡಲಾಗುತ್ತದೆ. ಇದರಿಂದ ಜೀವವು ಪ್ರೇತತ್ವದಿಂದ ಮುಕ್ತವಾಗಿ ಪಿತೃಲೋಕವನ್ನು ಸೇರುತ್ತದೆ.\n\n*ಗಮನಿಸಿ: ಆಚರಣೆಗಳು ಮನೆತನದ ಸಂಪ್ರದಾಯ ಹಾಗೂ ಗೋತ್ರ ಸೂತ್ರಗಳ ಆಧಾರದ ಮೇಲೆ ಬದಲಾಗುತ್ತವೆ.*";
    } else if (lowMessage.includes("10") || lowMessage.includes("೧೦") || lowMessage.includes("ಹತ್ತನೇ")) {
      offlineReply += "**೧೦ನೇ ದಿನದ ವಿಧಿ:**\nಹತ್ತನೇ ದಿನದಂದು ಪ್ರಭೂತ ಬಲಿ ಕೊಟ್ಟು ಪ್ರೇತ ಶರೀರದ ಸಂಪೂರ್ಣ ನಿರ್ಮಾಣವಾಗುತ್ತದೆ ಎನ್ನಲಾಗುತ್ತದೆ. ಈ ದಿನ ಹಸಿವು ಮತ್ತು ಬಾಯಾರಿಕೆ ಪರಿಹಾರಕ್ಕಾಗಿ ವಿಶೇಷ ತರ್ಪಣ ನೀಡಿ ಕೇಶ ಮುಂಡನ ಮಾಡಿಕೊಳ್ಳಲಾಗುತ್ತದೆ.\n\n*ಗಮನಿಸಿ: ನಿಮ್ಮ ಮನೆತನದ ಪದ್ಧತಿಯಂತೆ ಪುರೋಹಿತರ ಮಾರ್ಗದರ್ಶನದಲ್ಲಿ ನಡೆಸಿ.*";
    } else if (lowMessage.includes("antyeshti") || lowMessage.includes("ಅಂತ್ಯೇಷ್ಟಿ")) {
      offlineReply += "**ಅಂತ್ಯೇಷ್ಟಿ ಸಂಸ್ಕಾರ:**\nಹದಿನಾರು ಸಂಸ್ಕಾರಗಳಲ್ಲಿ ಅಂತ್ಯೇಷ್ಟಿ ಕೊನೆಯದು. ಇದರ ಅರ್ಥ 'ಅಂತಿಮ ಯಜ್ಞ'. ಪಂಚಭೂತಗಳಿಂದಾದ ಶರೀರವನ್ನು ಮರಳಿ ಶ್ರದ್ಧಾಪೂರ್ವಕವಾಗಿ ಪಂಚಭೂತಗಳಿಗೇ ಅರ್ಪಿಸುವ ಪವಿತ್ರ ಕ್ರಿಯೆ ಇದಾಗಿದೆ.\n\n*ಗಮನಿಸಿ: ಆಚರಣೆಗಳು ಋಗ್ವೇದ, ಯಜುರ್ವೇದ ಸೂತ್ರಗಳ ಪ್ರಕಾರ ಸಣ್ಣಪುಟ್ಟ ಬದಲಾವಣೆಗಳನ್ನು ಹೊಂದಿರಬಹುದು.*";
    } else {
      offlineReply += "ಭಾರತೀಯ ಸನಾತನ ಧರ್ಮದಲ್ಲಿ ಜನನದಿಂದ ಮರಣದವರೆಗಿನ ಸಂಸ್ಕಾರಗಳಿಗೆ ಅದರದ್ದೇ ಆದ ವೈಜ್ಞಾನಿಕ ಮತ್ತು ಆಧ್ಯಾತ್ಮಿಕ ಕಾರಣಗಳಿವೆ. ಪಿಂಡ ಪ್ರದಾನ, ಶ್ರಾದ್ಧ, ಸಪಿಂಡೀಕರಣ ಇತ್ಯಾದಿಗಳು ಜೀವದ ಮರಣೋತ್ತರ ಪ್ರಯಾಣಕ್ಕೆ ಸಹಾಯ ಮಾಡುತ್ತವೆ.\n\nಹೆಚ್ಚಿನ ಮಾಹಿತಿ ಹಾಗೂ ಖಚಿತ ಸಂಕಲ್ಪಕ್ಕೆ ಇ-ಬುಕ್ ಪುಟಗಳನ್ನು ಅಥವಾ ನಿಮ್ಮ ಕೌಟುಂಬಿಕ ಪುರೋಹಿತರನ್ನು ಸಂಪರ್ಕಿಸಿ. (ಅಭ್ಯಾಸಗಳು ನಿಮ್ಮ ಕುಟುಂಬ ಮತ್ತು ಶಾಖೆಯ ಸಂಪ್ರದಾಯಗಳಿಗೆ ಅನುಗುಣವಾಗಿ ಬದಲಾಗುತ್ತವೆ.)";
    }
  } else {
    offlineReply = "Running in Grantha AI Offline Smart Fallback Mode:\n\n";
    if (lowMessage.includes("pinda") || lowMessage.includes("rice")) {
      offlineReply += "**Significance of Pinda Pradana:**\nThe Pinda (cooked rice ball with black sesame) represents the physical elements (Earth and Water) supplying nourishment and structure to the transitioning subtle body (Prāna-sharīra). It serves to resolve the earthly attachments and unite the departed soul with their ancestry.\n\n*Note: Practices differ by family lineage (Sutra/Gotra) and local tradition (Deshachara). Consult your family priest for exact performance details.*";
    } else if (lowMessage.includes("12") || lowMessage.includes("twelve") || lowMessage.includes("sapindi")) {
      offlineReply += "**Day 12 - Sapindikarana Ritual:**\nSapindikarana is the transitional bridge where the individual departed soul (Preta) of the deceased is formally accepted into the ancestral fold (Pitrus). Under this supreme rite, the Preta-Pinda is merged with the three Pitru-Pindas (representing Father, Grandfather, and Great-grandfather).\n\n*Note: Custom dictates minor variations across Madhwa, Smartha, or Sri Vaishnava branches.*";
    } else if (lowMessage.includes("10") || lowMessage.includes("ten")) {
      offlineReply += "**Day 10 - Completion of Initial Offerings:**\nDay 10 signifies the termination of the initial state of mourning. Special offerings are made to quench hunger and thirst, and the close male relatives undergo shaving (Vapana) for physical purification.\n\n*Note: Individual family traditions guide this performance.*";
    } else if (lowMessage.includes("antyeshti") || lowMessage.includes("death")) {
      offlineReply += "**Antyeshti Sanskara:**\nAntyeshti literally translates to the 'Ultimate Sacrifice' or 'Homa' where the physical body is reverently clean and dissolved back into the Five Great Elements (Panchabhutas) via Agni.\n\n*Note: Textual guides like Apastamba and Bodhayana describe specific variations.*";
    } else {
      offlineReply += "Brahmin traditions place high cosmic emphasis on post-life rituals (Urdhva-Deha Kriya) to assist the Atman in its celestial journey. Pitru Kriyas ensure ancestral blessings, and spiritual purity is maintained through exact mantras and physical discipline.\n\n*Note: Practices differ by family lineage and local tradition. Always consult your family Purohita.*";
    }
  }

  return res.json({ reply: offlineReply });
});

// Serve frontend assets
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
