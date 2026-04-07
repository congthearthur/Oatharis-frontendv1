import { useState } from "react"
import { Info, X } from "lucide-react"
import { useLanguage } from "../lib/i18n"

export function LegalDisclaimer() {
  const { language } = useLanguage()
  const [dismissed, setDismissed] = useState(() => {
    try { return localStorage.getItem("lex_disclaimer_dismissed") === "1" } catch { return false }
  })

  if (dismissed) return null

  return (
    <div className="w-full bg-lex-primary/5 border-b border-lex-primary/15 px-4 py-2.5">
      <div className="container mx-auto flex items-start gap-3">
        <Info className="h-4 w-4 text-lex-primary/70 shrink-0 mt-0.5" />
        <p className="text-xs text-lex-text/70 leading-relaxed flex-1">
          {language === 'vi'
            ? 'Oatharis cung cấp thông tin pháp lý chung chỉ mang tính tham khảo. Nội dung này không cấu thành tư vấn pháp lý và không thay thế cho lời khuyên của luật sư được cấp phép. Đối với các vấn đề pháp lý cụ thể, hãy tham khảo ý kiến của một chuyên gia pháp lý có trình độ.'
            : 'Oatharis provides general legal information for reference only. This content does not constitute legal advice and is not a substitute for advice from a licensed attorney. For specific legal matters, consult a qualified legal professional.'}
        </p>
        <button
          onClick={() => {
            setDismissed(true)
            try { localStorage.setItem("lex_disclaimer_dismissed", "1") } catch {}
          }}
          className="shrink-0 text-lex-text/40 hover:text-lex-text/70 transition-colors"
          aria-label="Dismiss"
        >
          <X className="h-4 w-4" />
        </button>
      </div>
    </div>
  )
}
