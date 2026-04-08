import express from "express"
import type { Request, Response, NextFunction } from "express"
import { GoogleGenAI } from "@google/genai"
import { createClient } from "@supabase/supabase-js"
import dotenv from "dotenv"
import path from "path"
import { fileURLToPath } from "url"

dotenv.config()

const __dirname = path.dirname(fileURLToPath(import.meta.url))

const app = express()
app.use(express.json())

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY ?? "" })

const supabaseAdmin = createClient(
  process.env.SUPABASE_URL ?? "",
  process.env.SUPABASE_SERVICE_KEY ?? ""
)

// Auth middleware — validates Supabase JWT, attaches user to req
async function requireAuth(req: Request, res: Response, next: NextFunction) {
  const token = req.headers.authorization?.replace("Bearer ", "")
  if (!token) return res.status(401).json({ error: "Unauthorized" })
  const { data: { user }, error } = await supabaseAdmin.auth.getUser(token)
  if (error || !user) return res.status(401).json({ error: "Unauthorized" })
  ;(req as Request & { user: typeof user }).user = user
  next()
}

// Contract analysis endpoint
app.post("/api/analyze-contract", requireAuth, async (req, res) => {
  const { contractText, language } = req.body as { contractText: string; language: string }

  if (!contractText?.trim()) {
    return res.status(400).json({ error: "contractText is required" })
  }

  const prompt = `You are a legal expert specializing in Vietnamese law. Analyze the following contract and return a JSON response with this exact structure:
{
  "summary": "A 2-3 sentence summary of what this contract is about",
  "flags": [
    {
      "type": "risk" | "warning" | "ok",
      "clause": "Short name of the clause or section",
      "explanation": "Brief explanation of the issue or confirmation that it is compliant"
    }
  ]
}

Use "risk" for serious legal issues or missing critical clauses, "warning" for ambiguous or potentially problematic clauses, and "ok" for well-drafted compliant clauses. Reference relevant Vietnamese laws where applicable (e.g., Labor Code 2019, PDPL 2025, Decree 356/2025). Return only valid JSON, no markdown.

CONTRACT:
${contractText}`

  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.0-flash",
      contents: prompt,
    })
    const text = response.text?.trim() ?? ""
    const cleaned = text.replace(/```json|```/g, "").trim()
    const parsed = JSON.parse(cleaned)
    res.json(parsed)
  } catch (err) {
    const msg = language === "vi"
      ? "Không thể phân tích hợp đồng. Vui lòng thử lại."
      : "Could not analyze the contract. Please try again."
    res.status(500).json({ summary: msg, flags: [] })
  }
})

// Chat endpoint
app.post("/api/chat", requireAuth, async (req, res) => {
  const { message, language } = req.body as { message: string; language: string }

  if (!message?.trim()) {
    return res.status(400).json({ error: "message is required" })
  }

  const systemPrompt = language === "vi"
    ? `Bạn là trợ lý AI pháp lý chuyên nghiệp của Oatharis, chuyên về luật Việt Nam trong các lĩnh vực: Quyền riêng tư dữ liệu (PDPL 2025, Nghị định 356/2025), Luật lao động (Bộ luật Lao động 2019), và Luật hình sự (Bộ luật Hình sự 2015). Trả lời bằng tiếng Việt, chính xác, rõ ràng và trích dẫn điều khoản pháp luật cụ thể khi có thể. Luôn nhắc nhở người dùng rằng đây là tư vấn pháp lý chung và không thay thế cho luật sư chuyên nghiệp.`
    : `You are Oatharis's professional legal AI assistant, specializing in Vietnamese law across: Data Privacy (PDPL 2025, Decree 356/2025), Labor Law (Labor Code 2019), and Criminal Law (Penal Code 2015). Answer in English, accurately and clearly, citing specific legal provisions where possible. Always remind users this is general legal guidance and not a substitute for professional legal counsel.`

  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.0-flash",
      contents: `${systemPrompt}\n\nUser question: ${message}`,
    })
    res.json({ text: response.text?.trim() ?? "" })
  } catch (err) {
    const msg = language === "vi"
      ? "Không thể tạo phản hồi. Vui lòng thử lại."
      : "Could not generate a response. Please try again."
    res.status(500).json({ text: msg })
  }
})

// Chat title generation endpoint
app.post("/api/chat-title", requireAuth, async (req, res) => {
  const { message } = req.body as { message: string }
  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.0-flash",
      contents: `Generate a short, concise title (4-6 words max) for a legal chat that starts with this message. Return only the title, no quotes, no punctuation at the end:\n\n"${message}"`
    })
    res.json({ title: response.text?.trim() || message.substring(0, 30) })
  } catch {
    res.json({ title: message.length > 30 ? message.substring(0, 30) + "..." : message })
  }
})

// Serve built frontend in production
const distPath = path.join(__dirname, "dist")
app.use(express.static(distPath))
app.get("*", (_req, res) => {
  res.sendFile(path.join(distPath, "index.html"))
})

const PORT = process.env.PORT || 3001
app.listen(PORT, () => {
  console.log(`Oatharis API server running on port ${PORT}`)
})
