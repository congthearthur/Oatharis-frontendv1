import { Link } from "react-router-dom"
import { Scale } from "lucide-react"
import { useLanguage } from "../lib/i18n"

export function Footer() {
  const { language } = useLanguage()

  return (
    <footer className="bg-lex-accent text-white py-16">
      <div className="container mx-auto px-4 md:px-8 grid grid-cols-1 md:grid-cols-4 gap-12">
        <div className="col-span-1 md:col-span-2">
          <Link to="/" className="flex items-center gap-2 mb-6">
            <Scale className="h-8 w-8 text-white" />
            <span className="font-serif text-2xl font-semibold tracking-tight">Oatharis</span>
          </Link>
          <p className="text-white/70 max-w-sm mb-8">
            {language === 'vi' 
              ? 'Nền tảng AI pháp lý cao cấp thu hẹp khoảng cách giữa hỗ trợ pháp lý chuyên nghiệp và trí tuệ nhân tạo dễ tiếp cận.' 
              : 'Premium legal AI platform bridging the gap between professional legal assistance and accessible artificial intelligence.'}
          </p>
          <p className="text-sm text-white/50">
            &copy; {new Date().getFullYear()} Oatharis. {language === 'vi' ? 'Đã đăng ký Bản quyền.' : 'All rights reserved.'}
          </p>
        </div>
        
        <div>
          <h4 className="font-serif text-lg mb-6">{language === 'vi' ? 'Lĩnh vực cốt lõi' : 'Core Areas'}</h4>
          <ul className="space-y-4 text-white/70">
            <li><Link to="/regulations/data-privacy" className="hover:text-white transition-colors">{language === 'vi' ? 'Quyền riêng tư dữ liệu' : 'Data Privacy'}</Link></li>
            <li><Link to="/regulations/labor-law" className="hover:text-white transition-colors">{language === 'vi' ? 'Luật lao động' : 'Labor Law'}</Link></li>
            <li><Link to="/regulations/criminal-law" className="hover:text-white transition-colors">{language === 'vi' ? 'Luật hình sự' : 'Criminal Law'}</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="font-serif text-lg mb-6">{language === 'vi' ? 'Liên kết nhanh' : 'Quick Links'}</h4>
          <ul className="space-y-4 text-white/70">
            <li><Link to="/about" className="hover:text-white transition-colors">{language === 'vi' ? 'Về chúng tôi' : 'About Us'}</Link></li>
            <li><Link to="/consult" className="hover:text-white transition-colors">{language === 'vi' ? 'Tư vấn luật sư' : 'Consult a Lawyer'}</Link></li>
            <li><Link to="/assistant" className="hover:text-white transition-colors">{language === 'vi' ? 'Trợ lý AI' : 'AI Assistance'}</Link></li>
            <li><Link to="/profile" className="hover:text-white transition-colors">{language === 'vi' ? 'Hồ sơ của tôi' : 'My Profile'}</Link></li>
          </ul>
        </div>
      </div>
    </footer>
  )
}
