import { FileSignature, Clock } from "lucide-react"
import { useLanguage } from "../lib/i18n"

export function Contracts() {
  const { language } = useLanguage()

  return (
    <div className="min-h-screen bg-lex-bg flex flex-col">
      {/* Hero */}
      <section className="bg-lex-primary text-white py-16 px-4 md:px-8">
        <div className="container mx-auto max-w-5xl">
          <div className="flex items-center gap-3 mb-4">
            <div className="h-10 w-10 rounded-xl bg-white/10 flex items-center justify-center">
              <FileSignature className="h-5 w-5" />
            </div>
            <span className="text-white/60 text-sm font-medium uppercase tracking-widest">
              {language === 'vi' ? 'Môi trường hợp đồng' : 'Contract Environment'}
            </span>
          </div>
          <h1 className="text-4xl md:text-5xl font-serif mb-4">
            {language === 'vi' ? 'Soạn thảo hợp đồng' : 'Contract Drafting'}
          </h1>
          <p className="text-white/70 text-lg max-w-2xl font-light">
            {language === 'vi'
              ? 'Xây dựng, gắn cờ và xem xét hợp đồng với sự hỗ trợ của AI.'
              : 'Build, flag, and review your contracts with AI assistance.'}
          </p>
        </div>
      </section>

      {/* Coming Soon */}
      <div className="flex-1 flex items-center justify-center px-4 py-20">
        <div className="text-center max-w-md">
          <div className="h-20 w-20 rounded-2xl bg-lex-primary/10 flex items-center justify-center mx-auto mb-6">
            <Clock className="h-10 w-10 text-lex-primary" />
          </div>
          <h2 className="text-3xl font-serif text-lex-primary mb-4">
            {language === 'vi' ? 'Sắp ra mắt' : 'Coming Soon'}
          </h2>
          <p className="text-lex-text/60 text-base leading-relaxed">
            {language === 'vi'
              ? 'Tính năng soạn thảo hợp đồng đang được phát triển. Chúng tôi sẽ sớm ra mắt với trải nghiệm tốt hơn.'
              : 'The contract drafting feature is currently under development. We\'ll be launching soon with an improved experience.'}
          </p>
        </div>
      </div>
    </div>
  )
}
