import { Link } from "react-router-dom"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { ShieldCheck, Briefcase, Scale, ArrowRight, MessageSquare, CheckCircle2, FileText, Lock, Users, FileSignature } from "lucide-react"
import { useLanguage } from "../lib/i18n"
import { HowItWorks } from "../components/HowItWorks"

export function Home() {
  const { language } = useLanguage()

  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="relative w-full py-24 md:py-32 lg:py-48 text-white overflow-hidden" style={{ backgroundImage: 'url(/rrr.jpg)', backgroundSize: 'cover', backgroundPosition: 'center', backgroundRepeat: 'no-repeat' }}>
        <div className="absolute inset-0 bg-lex-primary/80" />
        <div className="container mx-auto px-4 md:px-8 relative z-10">
          <div className="max-w-3xl">
            <h1 className="text-5xl md:text-7xl font-serif mb-6 leading-tight">
              {language === 'vi' ? 'Trợ lý AI pháp lý' : 'Your Personal'}<br/><span className="text-white/80">{language === 'vi' ? 'cá nhân của bạn.' : 'Legal AI Assistant.'}</span>
            </h1>
            <p className="text-lg md:text-xl text-white/80 mb-10 max-w-2xl font-light leading-relaxed">
              {language === 'vi' 
                ? 'Oatharis cung cấp Trợ lý AI cá nhân chuyên sâu về Quyền riêng tư dữ liệu, Luật lao động và Luật hình sự. Nhận hướng dẫn pháp lý chính xác, tức thì mọi lúc, mọi nơi.'
                : 'Oatharis provides a Personal AI Assistant specializing in Data Privacy, Labor Law, and Criminal Law. Get accurate, instant legal guidance anytime, anywhere.'}
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link to="/assistant">
                <Button size="lg" className="w-full sm:w-auto bg-white text-lex-primary hover:bg-lex-muted">
                  {language === 'vi' ? 'Trò chuyện với Trợ lý AI' : 'Chat with AI Assistant'}
                </Button>
              </Link>
              <Link to="/contracts">
                <Button size="lg" variant="outline" className="w-full sm:w-auto border-white text-white hover:bg-white/10">
                  {language === 'vi' ? 'Soạn thảo, gắn cờ và xem xét hợp đồng' : 'Build, flag and review your contracts'}
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-24 bg-lex-bg">
        <div className="container mx-auto px-4 md:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-4xl font-serif text-lex-primary mb-6">
                {language === 'vi' ? 'Thu hẹp khoảng cách giữa hỗ trợ pháp lý và AI' : 'Bridging the gap between legal support and AI'}
              </h2>
              <p className="text-lg text-lex-text/80 mb-6 leading-relaxed">
                {language === 'vi' 
                  ? 'Việc tiếp cận pháp lý không nên là một điều xa xỉ. Oatharis được xây dựng để trao quyền cho cá nhân và doanh nghiệp với sự hỗ trợ pháp lý thông minh và chính xác.'
                  : 'Legal access shouldn\'t be a luxury. Oatharis is built to empower individuals and businesses with intelligent and accurate legal assistance.'}
              </p>
              <p className="text-lg text-lex-text/80 mb-8 leading-relaxed">
                {language === 'vi'
                  ? 'Cho dù bạn cần tìm hiểu một điều khoản phức tạp, cập nhật các quy định mới nhất hay kết nối trực tiếp với chuyên gia pháp lý đã được xác minh, nền tảng của chúng tôi cung cấp một môi trường an toàn, đáng tin cậy cho mọi nhu cầu pháp lý của bạn.'
                  : 'Whether you need to explain a complex clause, stay updated with the latest regulations, or connect directly with a verified legal expert, our platform provides a secure, reliable environment for all your legal needs.'}
              </p>
              <Link to="/about">
                <Button variant="link" className="px-0 text-lex-primary text-lg group">
                  {language === 'vi' ? 'Tìm hiểu thêm về sứ mệnh của chúng tôi' : 'Learn more about our mission'}
                  <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                </Button>
              </Link>
            </div>
            <div className="relative">
              <div className="aspect-[4/3] rounded-2xl overflow-hidden shadow-2xl">
                <img src="https://images.unsplash.com/photo-1589994965851-a8f479c573a9?auto=format&fit=crop&q=80" alt="Scales of justice" className="object-cover w-full h-full" />
              </div>
              <div className="absolute -bottom-8 -left-8 bg-white p-8 rounded-2xl shadow-xl max-w-xs hidden md:block border border-lex-border group/card cursor-default">
                <Scale className="h-10 w-10 text-lex-primary mb-4" />
                <h3 className="font-serif text-xl mb-2">{language === 'vi' ? 'Nguồn đã xác minh' : 'Verified Sources'}</h3>
                <p className="text-sm text-lex-text/70">
                  {language === 'vi' ? 'Mọi câu trả lời của AI đều được hỗ trợ bởi các điều khoản và quy định pháp luật có thể trích dẫn.' : 'Every AI response is backed by citable legal clauses and regulations.'}
                </p>
                {/* Tooltip */}
                <div className="absolute -top-14 left-1/2 -translate-x-1/2 w-72 bg-lex-primary text-white text-xs leading-relaxed px-4 py-2.5 rounded-xl shadow-lg opacity-0 group-hover/card:opacity-100 transition-opacity duration-200 pointer-events-none text-center">
                  {language === 'vi'
                    ? 'AI của chúng tôi trích dẫn các luật mới nhất như Luật BVDLCN 2025, Nghị định 356/2025.'
                    : 'Our AI cites the latest laws and decrees such as PDPL 2025, Decree 356/2025.'}
                  <div className="absolute top-full left-1/2 -translate-x-1/2 border-4 border-transparent border-t-lex-primary" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Expertise Section */}
      <section className="py-24 bg-white border-y border-lex-border">
        <div className="container mx-auto px-4 md:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-serif text-lex-primary mb-4">{language === 'vi' ? 'Lĩnh vực chuyên môn cốt lõi' : 'Core Areas of Expertise'}</h2>
            <p className="text-lg text-lex-text/70 max-w-2xl mx-auto">
              {language === 'vi' 
                ? 'Trợ lý AI cá nhân của chúng tôi chuyên sâu vào ba lĩnh vực pháp lý cốt lõi, cung cấp cho bạn hướng dẫn chính xác, đáng tin cậy và có thể trích dẫn.'
                : 'Our personal AI assistant specializes in three core legal areas, providing you with accurate, reliable, and citable guidance.'}
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                title: language === 'vi' ? "Quyền riêng tư dữ liệu" : "Data Privacy",
                desc: language === 'vi' ? "Điều hướng các quy định mới nhất như Luật BVDLCN 2025 (Luật số 91/2025/QH15) và Nghị định 356/2025/NĐ-CP và đảm bảo thực tiễn xử lý dữ liệu của bạn tuân thủ pháp luật Việt Nam." : "Navigate the latest regulations including the PDPL 2025 (Law No. 91/2025/QH15) and Decree 356/2025/ND-CP and ensure your data handling practices comply with Vietnamese law.",
                icon: ShieldCheck,
                path: "/regulations/data-privacy"
              },
              {
                title: language === 'vi' ? "Luật lao động" : "Labor Law",
                desc: language === 'vi' ? "Hiểu rõ quyền của người lao động, thủ tục chấm dứt hợp đồng, an toàn nơi làm việc và tranh chấp theo Bộ luật Lao động 2019." : "Understand employee rights, termination procedures, workplace safety, and disputes under the Labor Code 2019.",
                icon: Briefcase,
                path: "/regulations/labor-law"
              },
              {
                title: language === 'vi' ? "Luật hình sự" : "Criminal Law",
                desc: language === 'vi' ? "Nhận giải thích rõ ràng về các quy định hình sự, thủ tục, tội nhẹ và phân loại tội phạm theo Bộ luật Hình sự 2015." : "Get clear explanations of criminal regulations, procedures, misdemeanors, and crime classifications under the Penal Code 2015.",
                icon: Scale,
                path: "/regulations/criminal-law"
              },
            ].map((domain, i) => (
              <Card key={i} className="hover:shadow-md transition-shadow duration-300 border-lex-border/60 flex flex-col group">
                <CardHeader className="flex-1">
                  <div className="h-12 w-12 rounded-full bg-lex-primary/5 flex items-center justify-center mb-4 text-lex-primary transition-all duration-300 group-hover:bg-lex-primary/15 group-hover:shadow-[0_0_16px_4px_rgba(26,54,93,0.25)]">
                    <domain.icon className="h-6 w-6 transition-transform duration-300 group-hover:scale-110" />
                  </div>
                  <CardTitle>{domain.title}</CardTitle>
                  <CardDescription className="text-base mt-2">{domain.desc}</CardDescription>
                </CardHeader>
                <CardFooter>
                  <Link to={domain.path} className="w-full">
                    <Button variant="outline" className="w-full group">
                      {language === 'vi' ? `Xem quy định ${domain.title}` : `View ${domain.title} Regs`}
                      <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                    </Button>
                  </Link>
                </CardFooter>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* How it Works Section */}
      <HowItWorks />

      {/* Consultation Banner */}
      <section className="py-24 bg-lex-accent text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1521791055366-0d553872125f?auto=format&fit=crop&q=80')] bg-cover bg-center opacity-20 mix-blend-overlay"></div>
        <div className="container mx-auto px-4 md:px-8 relative z-10 text-center">
          <h2 className="text-4xl md:text-5xl font-serif mb-6">{language === 'vi' ? 'Cần tư vấn pháp lý chuyên gia?' : 'Need Expert Legal Advice?'}</h2>
          <p className="text-xl text-white/80 mb-10 max-w-2xl mx-auto font-light">
            {language === 'vi' 
              ? 'Đôi khi AI là chưa đủ. Kết nối với mạng lưới chuyên gia pháp lý đã được xác minh của chúng tôi để được tư vấn cá nhân hóa và xem xét tài liệu.'
              : 'Sometimes AI is not enough. Connect with our network of verified legal experts for personalized consultation and document review.'}
          </p>
          <Link to="/consult">
            <Button size="lg" className="bg-white text-lex-accent hover:bg-lex-muted">
              {language === 'vi' ? 'Nhận tư vấn' : 'Get Consultation'}
            </Button>
          </Link>
        </div>
      </section>
    </div>
  )
}
