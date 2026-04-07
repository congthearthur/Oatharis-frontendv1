import { Link } from "react-router-dom"
import { Button } from "@/components/ui/button"
import { Scale, ShieldCheck, Zap, Users } from "lucide-react"
import { useLanguage } from "../lib/i18n"
import React, { useRef } from "react"
import { motion, useInView } from "motion/react"

function GlowBorderCard({ children, className }: { children: React.ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once: true, amount: 0.3 })

  const transition = (delay = 0) => ({
    duration: 2.4,
    ease: [0.4, 0, 0.2, 1] as number[],
    delay,
    repeat: 0,
  })

  return (
    <div ref={ref} className={`relative ${className ?? ""}`}>
      <svg
        className="absolute inset-0 w-full h-full pointer-events-none"
        style={{ overflow: "visible" }}
        aria-hidden="true"
      >
        <defs>
          <filter id="glow-blur" x="-30%" y="-30%" width="160%" height="160%">
            <feGaussianBlur in="SourceGraphic" stdDeviation="6" result="blur1" />
            <feGaussianBlur in="SourceGraphic" stdDeviation="12" result="blur2" />
            <feMerge>
              <feMergeNode in="blur2" />
              <feMergeNode in="blur1" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* Wide outer glow */}
        <motion.rect
          x="0" y="0" width="100%" height="100%"
          rx="16" ry="16"
          fill="none"
          stroke="#1a2b4b"
          strokeWidth="8"
          strokeOpacity={0.18}
          filter="url(#glow-blur)"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: isInView ? 1 : 0 }}
          transition={transition(0)}
        />

        {/* Medium glow halo */}
        <motion.rect
          x="0" y="0" width="100%" height="100%"
          rx="16" ry="16"
          fill="none"
          stroke="#2d5be3"
          strokeWidth="3"
          strokeOpacity={0.55}
          filter="url(#glow-blur)"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: isInView ? 1 : 0 }}
          transition={transition(0.05)}
        />

        {/* Crisp bright line on top */}
        <motion.rect
          x="0" y="0" width="100%" height="100%"
          rx="16" ry="16"
          fill="none"
          stroke="#1a2b4b"
          strokeWidth="1.5"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: isInView ? 1 : 0 }}
          transition={transition(0)}
        />
      </svg>
      {children}
    </div>
  )
}

export function About() {
  const { language } = useLanguage()

  return (
    <div className="min-h-screen bg-lex-bg py-12 md:py-24">
      <div className="container mx-auto px-4 md:px-8 max-w-4xl">
        <div className="text-center mb-16">
          <Scale className="h-16 w-16 text-lex-primary mx-auto mb-6" />
          <h1 className="text-4xl md:text-5xl font-serif text-lex-primary mb-6">{language === 'vi' ? 'Về Oatharis' : 'About Oatharis'}</h1>
          <p className="text-xl text-lex-text/70 max-w-2xl mx-auto font-light leading-relaxed">
            {language === 'vi'
              ? 'Chúng tôi cung cấp Trợ lý AI cá nhân chuyên sâu về Quyền riêng tư dữ liệu, Luật lao động và Luật hình sự, giúp mọi người có thể tiếp cận sự rõ ràng về pháp lý ở cấp độ chuyên gia.'
              : 'We provide a Personal AI Assistant specializing in Data Privacy, Labor Law, and Criminal Law, making expert-level legal clarity accessible to everyone.'}
          </p>
        </div>

        <GlowBorderCard className="mb-16">
          <div className="bg-white rounded-2xl border border-lex-border p-8 md:p-12 shadow-sm">
            <h2 className="text-2xl font-serif text-lex-primary mb-4">{language === 'vi' ? 'Sứ mệnh của chúng tôi' : 'Our Mission'}</h2>
            <p className="text-lg text-lex-text/80 leading-relaxed mb-6">
              {language === 'vi'
                ? 'Việc điều hướng các lĩnh vực pháp lý chuyên biệt theo truyền thống thường tốn kém, chậm chạp và khó hiểu. Oatharis được thành lập với một sứ mệnh đơn giản: dân chủ hóa việc tiếp cận thông tin pháp lý chất lượng cao trong các lĩnh vực mà cá nhân và doanh nghiệp cần nhất—Quyền riêng tư dữ liệu, Luật lao động và Luật hình sự.'
                : 'Navigating specialized legal areas is traditionally expensive, slow, and confusing. Oatharis was founded with a simple mission: democratize access to high-quality legal information in the areas individuals and businesses need most—Data Privacy, Labor Law, and Criminal Law.'}
            </p>
            <p className="text-lg text-lex-text/80 leading-relaxed">
              {language === 'vi'
                ? 'Bằng cách kết hợp các mô hình AI hiện đại với các khuôn khổ pháp lý nghiêm ngặt, chúng tôi cung cấp một nền tảng nơi bạn có thể nhanh chóng hiểu các quy định phức tạp, đánh giá vị thế pháp lý của mình và kết nối với các chuyên gia đã được xác minh khi bạn cần chuyên môn của con người.'
                : 'By combining state-of-the-art AI models with rigorous legal frameworks, we provide a platform where you can quickly understand complex regulations, assess your legal standing, and connect with verified experts when you need human expertise.'}
            </p>
          </div>
        </GlowBorderCard>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          <div className="bg-white p-8 rounded-2xl border border-lex-border text-center">
            <div className="h-12 w-12 bg-lex-primary/10 rounded-full flex items-center justify-center mx-auto mb-4 text-lex-primary">
              <ShieldCheck className="h-6 w-6" />
            </div>
            <h3 className="font-serif text-xl mb-2">{language === 'vi' ? 'Tin cậy & Bảo mật' : 'Trust & Security'}</h3>
            <p className="text-sm text-lex-text/70">{language === 'vi' ? 'Mã hóa cấp ngân hàng và các giao thức bảo mật nghiêm ngặt bảo vệ thông tin nhạy cảm của bạn.' : 'Bank-grade encryption and strict security protocols protect your sensitive information.'}</p>
          </div>
          <div className="bg-white p-8 rounded-2xl border border-lex-border text-center">
            <div className="h-12 w-12 bg-lex-primary/10 rounded-full flex items-center justify-center mx-auto mb-4 text-lex-primary">
              <Zap className="h-6 w-6" />
            </div>
            <h3 className="font-serif text-xl mb-2">{language === 'vi' ? 'Rõ ràng tức thì' : 'Instant Clarity'}</h3>
            <p className="text-sm text-lex-text/70">{language === 'vi' ? 'Nhận câu trả lời ngay lập tức được hỗ trợ bởi các nguồn pháp lý và luật có thể trích dẫn.' : 'Get immediate answers backed by citable legal sources and statutes.'}</p>
          </div>
          <div className="bg-white p-8 rounded-2xl border border-lex-border text-center">
            <div className="h-12 w-12 bg-lex-primary/10 rounded-full flex items-center justify-center mx-auto mb-4 text-lex-primary">
              <Users className="h-6 w-6" />
            </div>
            <h3 className="font-serif text-xl mb-2">{language === 'vi' ? 'Mạng lưới chuyên gia' : 'Expert Network'}</h3>
            <p className="text-sm text-lex-text/70">{language === 'vi' ? 'Chuyển đổi liền mạch từ hỗ trợ AI sang tư vấn pháp lý của con người khi cần thiết.' : 'Seamlessly transition from AI support to human legal consultation when necessary.'}</p>
          </div>
        </div>

        <div className="text-center">
          <h2 className="text-2xl font-serif text-lex-primary mb-6">{language === 'vi' ? 'Sẵn sàng bắt đầu?' : 'Ready to get started?'}</h2>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Link to="/assistant">
              <Button size="lg" className="w-full sm:w-auto">{language === 'vi' ? 'Thử Trợ lý AI' : 'Try AI Assistant'}</Button>
            </Link>
            <Link to="/regulations">
              <Button size="lg" variant="outline" className="w-full sm:w-auto">{language === 'vi' ? 'Xem quy định' : 'View Regulations'}</Button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
