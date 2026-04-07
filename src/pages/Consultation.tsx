import { Link } from "react-router-dom"
import { Button } from "@/components/ui/button"
import { Users, Mail } from "lucide-react"
import { useLanguage } from "../lib/i18n"

export function Consultation() {
  const { language } = useLanguage()
  return (
    <div className="min-h-screen bg-lex-bg py-12 md:py-24">
      <div className="container mx-auto px-4 md:px-8 max-w-3xl">
        
        <div className="text-center mb-12">
          <div className="h-20 w-20 bg-lex-primary/10 rounded-full flex items-center justify-center mx-auto mb-6 text-lex-primary">
            <Users className="h-10 w-10" />
          </div>
          <h1 className="text-4xl md:text-5xl font-serif text-lex-primary mb-6">{language === 'vi' ? 'Mạng lưới chuyên gia sắp ra mắt' : 'Expert Network Coming Soon'}</h1>
          <p className="text-lg text-lex-text/70 max-w-2xl mx-auto leading-relaxed mb-10">
            {language === 'vi' ? 'Chúng tôi hiện đang xây dựng một mạng lưới các chuyên gia pháp lý đã được xác minh. Chẳng bao lâu nữa, bạn sẽ có thể chuyển đổi liền mạch từ hỗ trợ AI sang tư vấn pháp lý của con người, đặt lịch tư vấn trực tiếp thông qua Oatharis.' : 'We are currently building a network of verified legal professionals. Soon, you will be able to seamlessly transition from AI assistance to human legal consultation, booking appointments directly through Oatharis.'}
          </p>
          
          <div className="bg-white p-8 rounded-2xl border border-lex-border shadow-sm max-w-md mx-auto">
            <h3 className="font-serif text-xl mb-4">{language === 'vi' ? 'Tham gia danh sách chờ' : 'Join the Waitlist'}</h3>
            <p className="text-sm text-lex-text/60 mb-6">{language === 'vi' ? 'Trở thành người đầu tiên biết khi tính năng tư vấn chuyên gia của chúng tôi ra mắt.' : 'Be the first to know when our expert consultation feature launches.'}</p>
            
            <div className="flex flex-col gap-3">
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-lex-text/40" />
                <input 
                  type="email" 
                  placeholder={language === 'vi' ? "Nhập địa chỉ email của bạn" : "Enter your email address"} 
                  className="w-full rounded-lg border border-lex-border pl-10 pr-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-lex-primary/20 focus:border-lex-primary"
                />
              </div>
              <Button className="w-full">{language === 'vi' ? 'Thông báo cho tôi' : 'Notify Me'}</Button>
            </div>
          </div>
        </div>

        <div className="text-center mt-16">
          <p className="text-lex-text/60 mb-4">{language === 'vi' ? 'Trong thời gian chờ đợi, Trợ lý AI của chúng tôi sẵn sàng trợ giúp.' : 'In the meantime, our AI Assistant is ready to help.'}</p>
          <Link to="/assistant">
            <Button variant="outline">{language === 'vi' ? 'Thử Trợ lý AI' : 'Try AI Assistant'}</Button>
          </Link>
        </div>

      </div>
    </div>
  )
}

