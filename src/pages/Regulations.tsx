import { useParams, Link } from "react-router-dom"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { ShieldCheck, Briefcase, Scale, ArrowLeft, ExternalLink, BookOpen } from "lucide-react"
import { useLanguage } from "../lib/i18n"

export function Regulations() {
  const { area } = useParams<{ area: string }>()
  const { language } = useLanguage()

  const getAreaDetails = () => {
    switch (area) {
      case 'data-privacy':
        return {
          title: language === 'vi' ? 'Quyền riêng tư dữ liệu' : 'Data Privacy',
          icon: ShieldCheck,
          description: language === 'vi' 
            ? 'Các quy định và nghị định chính về bảo vệ dữ liệu cá nhân và an ninh mạng tại Việt Nam.' 
            : 'Key regulations and decrees regarding personal data protection and cybersecurity in Vietnam.',
          laws: [
            {
              title: language === 'vi' ? 'Luật Bảo vệ Dữ liệu Cá nhân (PDPL) - Luật số 91/2025/QH15' : 'Personal Data Protection Law (PDPL) - Law No. 91/2025/QH15',
              desc: language === 'vi' ? 'Luật bảo vệ dữ liệu cá nhân toàn diện đầu tiên của Việt Nam ở cấp độ luật, quy định quyền của chủ thể dữ liệu, nghĩa vụ của bên kiểm soát và xử lý dữ liệu, và các biện pháp bảo vệ dữ liệu. Có hiệu lực từ ngày 1/1/2026, thay thế Nghị định 13/2023/NĐ-CP.' : "Vietnam's first comprehensive standalone personal data protection law at the legislative level. Establishes data subject rights, controller and processor obligations, and data protection measures. Effective January 1, 2026, replacing Decree 13/2023/ND-CP.",
              year: '2025'
            },
            {
              title: language === 'vi' ? 'Nghị định 356/2025/NĐ-CP' : 'Decree 356/2025/ND-CP',
              desc: language === 'vi' ? 'Hướng dẫn chi tiết thi hành Luật Bảo vệ Dữ liệu Cá nhân. Quy định thủ tục đánh giá tác động bảo vệ dữ liệu (DPIA), chuyển dữ liệu xuyên biên giới, yêu cầu về Cán bộ bảo vệ dữ liệu (DPO) và thông báo vi phạm dữ liệu trong 72 giờ. Có hiệu lực từ ngày 1/1/2026.' : 'Implementing regulation for the PDPL, detailing procedures for Data Protection Impact Assessments (DPIAs), cross-border data transfers, Data Protection Officer (DPO) requirements, and mandatory 72-hour data breach notification. Effective January 1, 2026.',
              year: '2025'
            },
            {
              title: language === 'vi' ? 'Luật An ninh mạng' : 'Law on Cybersecurity',
              desc: language === 'vi' ? 'Quy định về hoạt động bảo vệ an ninh quốc gia và bảo đảm trật tự, an toàn xã hội trên không gian mạng.' : 'Regulates activities protecting national security and ensuring social order and safety in cyberspace.',
              year: '2018'
            }
          ]
        }
      case 'labor-law':
        return {
          title: language === 'vi' ? 'Luật lao động' : 'Labor Law',
          icon: Briefcase,
          description: language === 'vi' 
            ? 'Các bộ luật và nghị định chính điều chỉnh quan hệ lao động, quyền và nghĩa vụ của người lao động và người sử dụng lao động tại Việt Nam.' 
            : 'Key codes and decrees governing labor relations, rights, and obligations of employees and employers in Vietnam.',
          laws: [
            {
              title: language === 'vi' ? 'Bộ luật Lao động (Luật số 45/2019/QH14)' : 'Labor Code (No. 45/2019/QH14)',
              desc: language === 'vi' ? 'Bộ luật nền tảng quy định tiêu chuẩn lao động, quyền, nghĩa vụ và trách nhiệm của người lao động và người sử dụng lao động.' : 'The foundational code prescribing labor standards, rights, obligations, and responsibilities of employees and employers.',
              year: '2019'
            },
            {
              title: language === 'vi' ? 'Nghị định 145/2020/NĐ-CP' : 'Decree 145/2020/ND-CP',
              desc: language === 'vi' ? 'Quy định chi tiết và hướng dẫn thi hành một số điều của Bộ luật Lao động về điều kiện lao động và quan hệ lao động.' : 'Details and guides the implementation of certain articles of the Labor Code regarding labor conditions and relations.',
              year: '2020'
            },
            {
              title: language === 'vi' ? 'Luật Bảo hiểm xã hội (Luật số 41/2024/QH15)' : 'Law on Social Insurance (No. 41/2024/QH15)',
              desc: language === 'vi' ? 'Quy định về chế độ, chính sách bảo hiểm xã hội; quyền và trách nhiệm của các bên tham gia. Có hiệu lực từ ngày 1/7/2025, mở rộng diện bao phủ và tăng mức hưởng cho người lao động.' : 'Regulates social insurance regimes and policies; rights and responsibilities of participating parties. Effective July 1, 2025, expanding coverage and increasing benefits for workers.',
              year: '2024'
            }
          ]
        }
      case 'criminal-law':
        return {
          title: language === 'vi' ? 'Luật hình sự' : 'Criminal Law',
          icon: Scale,
          description: language === 'vi' 
            ? 'Các bộ luật chính quy định về tội phạm, hình phạt và thủ tục tố tụng hình sự tại Việt Nam.' 
            : 'Key codes defining crimes, penalties, and criminal procedures in Vietnam.',
          laws: [
            {
              title: language === 'vi' ? 'Bộ luật Hình sự (Luật số 12/2017/QH14)' : 'Penal Code (No. 12/2017/QH14)',
              desc: language === 'vi' ? 'Quy định về tội phạm và hình phạt, là cơ sở pháp lý để đấu tranh phòng, chống tội phạm.' : 'Defines crimes and penalties, serving as the legal basis for combating and preventing crimes.',
              year: '2015 (Sửa đổi 2017 / Amended 2017)'
            },
            {
              title: language === 'vi' ? 'Bộ luật Tố tụng hình sự (Luật số 101/2015/QH13, sửa đổi bởi Luật số 02/2021/QH15)' : 'Criminal Procedure Code (No. 101/2015/QH13, amended by No. 02/2021/QH15)',
              desc: language === 'vi' ? 'Quy định trình tự, thủ tục khởi tố, điều tra, truy tố, xét xử và thi hành án hình sự.' : 'Prescribes the order and procedures for initiation, investigation, prosecution, trial, and execution of criminal judgments.',
              year: '2015 (Sửa đổi 2021 / Amended 2021)'
            },
            {
              title: language === 'vi' ? 'Luật Thi hành án hình sự (Luật số 41/2019/QH14)' : 'Law on Criminal Enforcement (No. 41/2019/QH14)',
              desc: language === 'vi' ? 'Quy định nguyên tắc, trình tự, thủ tục thi hành bản án và quyết định hình sự; quản lý thi hành án phạt tù, cải tạo không giam giữ và các hình phạt bổ sung.' : 'Governs principles and procedures for enforcing criminal sentences and decisions, including management of imprisonment, non-custodial reform, and supplementary penalties.',
              year: '2019'
            }
          ]
        }
      default:
        return null
    }
  }

  const details = getAreaDetails()

  if (!area || !details) {
    return (
      <div className="min-h-screen bg-lex-bg py-12 md:py-24">
        <div className="container mx-auto px-4 md:px-8 max-w-4xl">
          <Link to="/" className="inline-flex items-center text-sm font-medium text-lex-primary hover:text-lex-accent mb-8 transition-colors">
            <ArrowLeft className="mr-2 h-4 w-4" />
            {language === 'vi' ? 'Quay lại trang chủ' : 'Back to Home'}
          </Link>
          <div className="bg-white rounded-2xl p-8 md:p-12 shadow-sm border border-lex-border mb-12">
            <h1 className="text-4xl md:text-5xl font-serif text-lex-primary mb-4">
              {language === 'vi' ? 'Lĩnh vực pháp luật' : 'Legal Areas'}
            </h1>
            <p className="text-lg text-lex-text/80 leading-relaxed max-w-2xl">
              {language === 'vi'
                ? 'Chọn một lĩnh vực pháp luật để xem các văn bản pháp luật chính của Việt Nam.'
                : 'Select a legal area to explore the key Vietnamese laws and regulations.'}
            </p>
          </div>
          <div className="grid gap-6">
            {[
              {
                title: language === 'vi' ? 'Quyền riêng tư dữ liệu' : 'Data Privacy',
                desc: language === 'vi' ? 'Luật BVDLCN 2025, Nghị định 356/2025 và Luật An ninh mạng 2018.' : 'PDPL 2025, Decree 356/2025, and the Cybersecurity Law 2018.',
                icon: ShieldCheck,
                path: '/regulations/data-privacy'
              },
              {
                title: language === 'vi' ? 'Luật lao động' : 'Labor Law',
                desc: language === 'vi' ? 'Bộ luật Lao động 2019, Nghị định 145/2020 và Luật Bảo hiểm xã hội 2024.' : 'Labor Code 2019, Decree 145/2020, and the Law on Social Insurance 2024.',
                icon: Briefcase,
                path: '/regulations/labor-law'
              },
              {
                title: language === 'vi' ? 'Luật hình sự' : 'Criminal Law',
                desc: language === 'vi' ? 'Bộ luật Hình sự 2015, Bộ luật Tố tụng hình sự 2015 và Luật Thi hành án hình sự 2019.' : 'Penal Code 2015, Criminal Procedure Code 2015, and Law on Criminal Enforcement 2019.',
                icon: Scale,
                path: '/regulations/criminal-law'
              }
            ].map((area, i) => (
              <Link to={area.path} key={i}>
                <div className="bg-white rounded-2xl p-8 border border-lex-border hover:border-lex-primary/40 hover:shadow-md transition-all duration-200 flex items-start gap-6 group">
                  <div className="h-14 w-14 rounded-full bg-lex-primary/5 flex items-center justify-center text-lex-primary shrink-0 group-hover:bg-lex-primary group-hover:text-white transition-colors">
                    <area.icon className="h-7 w-7" />
                  </div>
                  <div className="flex-1">
                    <h2 className="text-2xl font-serif text-lex-primary mb-2">{area.title}</h2>
                    <p className="text-lex-text/70">{area.desc}</p>
                  </div>
                  <ArrowLeft className="h-5 w-5 text-lex-primary/40 rotate-180 shrink-0 mt-1 group-hover:translate-x-1 transition-transform" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    )
  }

  const Icon = details.icon

  return (
    <div className="min-h-screen bg-lex-bg py-12 md:py-24">
      <div className="container mx-auto px-4 md:px-8 max-w-4xl">
        <Link to="/regulations" className="inline-flex items-center text-sm font-medium text-lex-primary hover:text-lex-accent mb-8 transition-colors">
          <ArrowLeft className="mr-2 h-4 w-4" />
          {language === 'vi' ? 'Quay lại danh sách lĩnh vực pháp luật' : 'Back to Legal Regulations'}
        </Link>

        <div className="bg-white rounded-2xl p-8 md:p-12 shadow-sm border border-lex-border mb-12">
          <div className="flex items-center gap-4 mb-6">
            <div className="h-16 w-16 rounded-full bg-lex-primary/10 flex items-center justify-center text-lex-primary shrink-0">
              <Icon className="h-8 w-8" />
            </div>
            <h1 className="text-4xl md:text-5xl font-serif text-lex-primary">{details.title}</h1>
          </div>
          <p className="text-lg text-lex-text/80 leading-relaxed max-w-2xl">
            {details.description}
          </p>
        </div>

        <div className="space-y-8">
          <h2 className="text-2xl font-serif text-lex-primary flex items-center gap-3">
            <BookOpen className="h-6 w-6" />
            {language === 'vi' ? 'Các văn bản pháp luật chính' : 'Key Legal Documents'}
          </h2>
          
          <div className="grid gap-6">
            {details.laws.map((law, index) => (
              <Card key={index} className="border-lex-border/60 hover:border-lex-primary/30 transition-colors shadow-sm">
                <CardHeader className="pb-3">
                  <div className="flex justify-between items-start gap-4">
                    <CardTitle className="text-xl font-serif text-lex-primary leading-tight">
                      {law.title}
                    </CardTitle>
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-lex-primary/10 text-lex-primary whitespace-nowrap">
                      {law.year}
                    </span>
                  </div>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-base text-lex-text/70">
                    {law.desc}
                  </CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        <div className="mt-16 text-center bg-lex-primary/5 rounded-2xl p-8 border border-lex-primary/10">
          <h3 className="text-xl font-serif text-lex-primary mb-3">
            {language === 'vi' ? 'Cần giải thích chi tiết hơn?' : 'Need a more detailed explanation?'}
          </h3>
          <p className="text-lex-text/70 mb-6 max-w-md mx-auto">
            {language === 'vi' 
              ? `Trợ lý AI của chúng tôi có thể giúp bạn hiểu rõ cách các quy định này áp dụng cho trường hợp cụ thể của bạn.` 
              : `Our AI Assistant can help you understand exactly how these regulations apply to your specific situation.`}
          </p>
          <Link to="/assistant">
            <Button size="lg" className="bg-lex-primary text-white hover:bg-lex-accent">
              {language === 'vi' ? 'Hỏi Trợ lý AI' : 'Ask AI Assistant'}
            </Button>
          </Link>
        </div>
      </div>
    </div>
  )
}
