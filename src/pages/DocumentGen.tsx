import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { FileText, CheckCircle2, ChevronRight, Download, Edit3, Save, AlertCircle } from "lucide-react"
import { useLanguage } from "../lib/i18n"
import { saveDocument } from "../lib/store"
import { useParams } from "react-router-dom"

export function DocumentGen() {
  const { language } = useLanguage()
  const { type } = useParams<{ type: string }>()
  const [step, setStep] = useState(1)
  const [formData, setFormData] = useState({
    partyA: "",
    partyB: "",
    effectiveDate: "",
    jurisdiction: "",
    confidentialityTerm: "3 năm"
  })
  const [isGenerating, setIsGenerating] = useState(false)
  const [isComplete, setIsComplete] = useState(false)

  const handleNext = () => {
    if (step < 3) setStep(step + 1)
    else {
      setIsGenerating(true)
      setTimeout(() => {
        setIsGenerating(false)
        setIsComplete(true)
        // Save to store so Profile reflects this document
        saveDocument({
          id: Date.now().toString(),
          title: formData.partyA && formData.partyB
            ? `NDA – ${formData.partyA} & ${formData.partyB}`
            : "Non-Disclosure Agreement",
          type: type ?? "nda",
          date: new Date().toISOString(),
          status: "Completed",
        })
      }, 2000)
    }
  }

  const handleBack = () => {
    if (step > 1) setStep(step - 1)
  }

  return (
    <div className="min-h-screen bg-lex-bg py-12">
      <div className="container mx-auto px-4 md:px-8 max-w-5xl">
        
        {/* Header & Stepper */}
        <div className="mb-12">
          <div className="flex items-center gap-3 mb-8">
            <div className="h-12 w-12 rounded-full bg-lex-primary/10 flex items-center justify-center text-lex-primary">
              <FileText className="h-6 w-6" />
            </div>
            <div>
              <h1 className="text-3xl font-serif text-lex-primary">{language === 'vi' ? 'Thỏa thuận bảo mật (NDA)' : 'Non-Disclosure Agreement (NDA)'}</h1>
              <p className="text-lex-text/60">{language === 'vi' ? 'Thỏa thuận bảo mật song phương tiêu chuẩn' : 'Standard Mutual Non-Disclosure Agreement'}</p>
            </div>
          </div>

          <div className="flex items-center justify-between relative">
            <div className="absolute left-0 top-1/2 -translate-y-1/2 w-full h-0.5 bg-lex-border -z-10"></div>
            <div className="absolute left-0 top-1/2 -translate-y-1/2 h-0.5 bg-lex-primary -z-10 transition-all duration-500" style={{ width: `${((step - 1) / 2) * 100}%` }}></div>
            
            {[1, 2, 3].map((s) => (
              <div key={s} className={`flex flex-col items-center gap-2 bg-lex-bg px-2 ${step >= s ? 'text-lex-primary' : 'text-lex-text/40'}`}>
                <div className={`h-8 w-8 rounded-full flex items-center justify-center text-sm font-medium border-2 transition-colors ${step > s ? 'bg-lex-primary border-lex-primary text-white' : step === s ? 'border-lex-primary bg-white text-lex-primary' : 'border-lex-border bg-white'}`}>
                  {step > s ? <CheckCircle2 className="h-5 w-5" /> : s}
                </div>
                <span className="text-xs font-medium uppercase tracking-wider hidden sm:block">
                  {s === 1 ? (language === 'vi' ? "Các bên" : "Parties") : s === 2 ? (language === 'vi' ? "Điều khoản" : "Terms") : (language === 'vi' ? "Đánh giá" : "Review")}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Main Content Area */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Form / Input Panel */}
          <div className="lg:col-span-2 space-y-6">
            {!isComplete ? (
              <Card className="border-lex-border shadow-sm">
                <CardHeader className="border-b border-lex-border/50 bg-lex-bg/30">
                  <CardTitle className="text-xl">
                    {step === 1 ? (language === 'vi' ? "Xác định các bên" : "Identify Parties") : step === 2 ? (language === 'vi' ? "Xác định điều khoản" : "Define Terms") : (language === 'vi' ? "Đánh giá chi tiết" : "Review Details")}
                  </CardTitle>
                  <CardDescription>
                    {step === 1 ? (language === 'vi' ? "Ai đang tham gia vào thỏa thuận này?" : "Who is entering into this agreement?") : step === 2 ? (language === 'vi' ? "Các điều kiện cụ thể của việc bảo mật là gì?" : "What are the specific conditions of confidentiality?") : (language === 'vi' ? "Vui lòng xác minh thông tin trước khi tạo tài liệu cuối cùng." : "Please verify the information before generating the final document.")}
                  </CardDescription>
                </CardHeader>
                <CardContent className="p-6 space-y-6">
                  {step === 1 && (
                    <div className="space-y-4">
                      <div className="space-y-2">
                        <label className="text-sm font-medium text-lex-text">{language === 'vi' ? 'Bên tiết lộ (Bên A)' : 'Disclosing Party (Party A)'}</label>
                        <input 
                          type="text" 
                          value={formData.partyA}
                          onChange={(e) => setFormData({...formData, partyA: e.target.value})}
                          placeholder={language === 'vi' ? "VD: Công ty Acme hoặc Nguyễn Văn A" : "e.g., Acme Corp or John Doe"} 
                          className="w-full rounded-lg border border-lex-border px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-lex-primary/20 focus:border-lex-primary"
                        />
                      </div>
                      <div className="space-y-2">
                        <label className="text-sm font-medium text-lex-text">{language === 'vi' ? 'Bên nhận (Bên B)' : 'Receiving Party (Party B)'}</label>
                        <input 
                          type="text" 
                          value={formData.partyB}
                          onChange={(e) => setFormData({...formData, partyB: e.target.value})}
                          placeholder={language === 'vi' ? "VD: Công ty Globex hoặc Trần Văn B" : "e.g., Globex Inc or Jane Smith"} 
                          className="w-full rounded-lg border border-lex-border px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-lex-primary/20 focus:border-lex-primary"
                        />
                      </div>
                    </div>
                  )}

                  {step === 2 && (
                    <div className="space-y-4">
                      <div className="space-y-2">
                        <label className="text-sm font-medium text-lex-text">{language === 'vi' ? 'Ngày có hiệu lực' : 'Effective Date'}</label>
                        <input 
                          type="date" 
                          value={formData.effectiveDate}
                          onChange={(e) => setFormData({...formData, effectiveDate: e.target.value})}
                          className="w-full rounded-lg border border-lex-border px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-lex-primary/20 focus:border-lex-primary"
                        />
                      </div>
                      <div className="space-y-2">
                        <label className="text-sm font-medium text-lex-text">{language === 'vi' ? 'Cơ quan tài phán (Tỉnh/Quốc gia)' : 'Jurisdiction (State/Country)'}</label>
                        <input 
                          type="text" 
                          value={formData.jurisdiction}
                          onChange={(e) => setFormData({...formData, jurisdiction: e.target.value})}
                          placeholder={language === 'vi' ? "VD: Hà Nội, Việt Nam" : "e.g., Hanoi, Vietnam"} 
                          className="w-full rounded-lg border border-lex-border px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-lex-primary/20 focus:border-lex-primary"
                        />
                      </div>
                      <div className="space-y-2">
                        <label className="text-sm font-medium text-lex-text">{language === 'vi' ? 'Thời hạn bảo mật' : 'Confidentiality Term'}</label>
                        <select 
                          value={formData.confidentialityTerm}
                          onChange={(e) => setFormData({...formData, confidentialityTerm: e.target.value})}
                          className="w-full rounded-lg border border-lex-border px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-lex-primary/20 focus:border-lex-primary bg-white"
                        >
                          <option>{language === 'vi' ? '1 năm' : '1 year'}</option>
                          <option>{language === 'vi' ? '2 năm' : '2 years'}</option>
                          <option>{language === 'vi' ? '3 năm' : '3 years'}</option>
                          <option>{language === 'vi' ? '5 năm' : '5 years'}</option>
                          <option>{language === 'vi' ? 'Vô thời hạn' : 'Indefinite'}</option>
                        </select>
                      </div>
                    </div>
                  )}

                  {step === 3 && (
                    <div className="space-y-6">
                      <div className="bg-lex-bg/50 p-4 rounded-xl border border-lex-border space-y-3">
                        <div className="grid grid-cols-3 gap-4 border-b border-lex-border/50 pb-3">
                          <span className="text-sm text-lex-text/60">{language === 'vi' ? 'Bên A' : 'Party A'}</span>
                          <span className="col-span-2 text-sm font-medium">{formData.partyA || (language === 'vi' ? "Chưa xác định" : "Not specified")}</span>
                        </div>
                        <div className="grid grid-cols-3 gap-4 border-b border-lex-border/50 pb-3">
                          <span className="text-sm text-lex-text/60">{language === 'vi' ? 'Bên B' : 'Party B'}</span>
                          <span className="col-span-2 text-sm font-medium">{formData.partyB || (language === 'vi' ? "Chưa xác định" : "Not specified")}</span>
                        </div>
                        <div className="grid grid-cols-3 gap-4 border-b border-lex-border/50 pb-3">
                          <span className="text-sm text-lex-text/60">{language === 'vi' ? 'Ngày có hiệu lực' : 'Effective Date'}</span>
                          <span className="col-span-2 text-sm font-medium">{formData.effectiveDate || (language === 'vi' ? "Chưa xác định" : "Not specified")}</span>
                        </div>
                        <div className="grid grid-cols-3 gap-4 border-b border-lex-border/50 pb-3">
                          <span className="text-sm text-lex-text/60">{language === 'vi' ? 'Cơ quan tài phán' : 'Jurisdiction'}</span>
                          <span className="col-span-2 text-sm font-medium">{formData.jurisdiction || (language === 'vi' ? "Chưa xác định" : "Not specified")}</span>
                        </div>
                        <div className="grid grid-cols-3 gap-4">
                          <span className="text-sm text-lex-text/60">{language === 'vi' ? 'Thời hạn' : 'Term'}</span>
                          <span className="col-span-2 text-sm font-medium">{formData.confidentialityTerm}</span>
                        </div>
                      </div>
                      <div className="flex items-start gap-3 p-4 bg-amber-50 text-amber-900 rounded-xl border border-amber-200">
                        <AlertCircle className="h-5 w-5 shrink-0 mt-0.5" />
                        <p className="text-sm">{language === 'vi' ? 'Vui lòng đảm bảo tất cả tên và cơ quan tài phán được viết chính xác. Tài liệu này sẽ được tạo dựa trên chính xác thông tin được cung cấp.' : 'Please ensure all names and jurisdictions are spelled correctly. This document will be generated based exactly on the information provided.'}</p>
                      </div>
                    </div>
                  )}
                </CardContent>
                <CardFooter className="flex justify-between border-t border-lex-border/50 bg-lex-bg/30 p-6">
                  <Button variant="outline" onClick={handleBack} disabled={step === 1 || isGenerating}>
                    {language === 'vi' ? 'Quay lại' : 'Back'}
                  </Button>
                  <Button onClick={handleNext} disabled={isGenerating} className="min-w-[120px]">
                    {isGenerating ? (
                      <span className="flex items-center gap-2">
                        <div className="h-4 w-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                        {language === 'vi' ? 'Đang tạo...' : 'Generating...'}
                      </span>
                    ) : step === 3 ? (
                      language === 'vi' ? "Tạo tài liệu" : "Generate Document"
                    ) : (
                      <span className="flex items-center">
                        {language === 'vi' ? 'Tiếp tục' : 'Continue'} <ChevronRight className="ml-2 h-4 w-4" />
                      </span>
                    )}
                  </Button>
                </CardFooter>
              </Card>
            ) : (
              <Card className="border-lex-border shadow-sm overflow-hidden">
                <div className="bg-lex-primary text-white p-8 text-center">
                  <div className="h-16 w-16 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4">
                    <CheckCircle2 className="h-8 w-8 text-white" />
                  </div>
                  <h2 className="text-2xl font-serif mb-2">{language === 'vi' ? 'Tạo tài liệu thành công' : 'Document Generated Successfully'}</h2>
                  <p className="text-white/80">{language === 'vi' ? 'Thỏa thuận bảo mật của bạn đã sẵn sàng để xem xét và tải xuống.' : 'Your Non-Disclosure Agreement is ready for review and download.'}</p>
                </div>
                <CardContent className="p-8 flex flex-col sm:flex-row gap-4 justify-center">
                  <Button size="lg" className="w-full sm:w-auto gap-2">
                    <Download className="h-5 w-5" /> {language === 'vi' ? 'Tải xuống PDF' : 'Download PDF'}
                  </Button>
                  <Button size="lg" variant="outline" className="w-full sm:w-auto gap-2">
                    <Save className="h-5 w-5" /> {language === 'vi' ? 'Lưu vào hồ sơ' : 'Save to Profile'}
                  </Button>
                  <Button size="lg" variant="ghost" className="w-full sm:w-auto gap-2" onClick={() => {setIsComplete(false); setStep(1)}}>
                    <Edit3 className="h-5 w-5" /> {language === 'vi' ? 'Chỉnh sửa chi tiết' : 'Edit Details'}
                  </Button>
                </CardContent>
              </Card>
            )}
          </div>

          {/* Preview Panel */}
          <div className="hidden lg:block">
            <div className="sticky top-24">
              <h3 className="text-sm font-semibold text-lex-text/50 uppercase tracking-wider mb-4">{language === 'vi' ? 'Xem trước trực tiếp' : 'Live Preview'}</h3>
              <div className="bg-white border border-lex-border shadow-sm rounded-lg p-6 h-[600px] overflow-y-auto font-serif text-sm leading-relaxed text-lex-text/80 relative">
                {isGenerating && (
                  <div className="absolute inset-0 bg-white/80 backdrop-blur-sm flex items-center justify-center z-10">
                    <div className="flex flex-col items-center gap-4">
                      <div className="h-8 w-8 border-4 border-lex-primary border-t-transparent rounded-full animate-spin"></div>
                      <p className="font-sans text-sm font-medium text-lex-primary">{language === 'vi' ? 'Đang soạn thảo tài liệu...' : 'Drafting document...'}</p>
                    </div>
                  </div>
                )}
                <div className="text-center mb-8">
                  <h4 className="font-bold text-lg uppercase tracking-widest mb-2">{language === 'vi' ? 'Thỏa thuận bảo mật song phương' : 'Mutual Non-Disclosure Agreement'}</h4>
                  <p>{language === 'vi' ? 'Thỏa thuận bảo mật song phương này ("Thỏa thuận" này) được ký kết kể từ ngày' : 'This Mutual Non-Disclosure Agreement (this "Agreement") is entered into as of'} <span className="bg-lex-primary/10 px-1 rounded">{formData.effectiveDate || (language === 'vi' ? "[Ngày]" : "[Date]")}</span> {language === 'vi' ? '("Ngày có hiệu lực").' : '("Effective Date").'}</p>
                </div>
                
                <p className="mb-4"><strong>{language === 'vi' ? 'GIỮA:' : 'BETWEEN:'}</strong></p>
                <p className="mb-6 pl-4 border-l-2 border-lex-border"><span className="bg-lex-primary/10 px-1 rounded font-bold">{formData.partyA || (language === 'vi' ? "[Tên Bên A]" : "[Party A Name]")}</span> {language === 'vi' ? '("Bên tiết lộ")' : '("Disclosing Party")'}</p>
                
                <p className="mb-4"><strong>{language === 'vi' ? 'VÀ:' : 'AND:'}</strong></p>
                <p className="mb-8 pl-4 border-l-2 border-lex-border"><span className="bg-lex-primary/10 px-1 rounded font-bold">{formData.partyB || (language === 'vi' ? "[Tên Bên B]" : "[Party B Name]")}</span> {language === 'vi' ? '("Bên nhận")' : '("Receiving Party")'}</p>
                
                <div className="space-y-4">
                  <p><strong>{language === 'vi' ? '1. Mục đích.' : '1. Purpose.'}</strong> {language === 'vi' ? 'Các bên mong muốn tìm hiểu một mối quan hệ kinh doanh tiềm năng...' : 'The parties wish to explore a potential business relationship...'}</p>
                  <p><strong>{language === 'vi' ? '2. Định nghĩa Thông tin bảo mật.' : '2. Definition of Confidential Information.'}</strong> {language === 'vi' ? '"Thông tin bảo mật" có nghĩa là tất cả thông tin không công khai...' : '"Confidential Information" means all non-public information...'}</p>
                  <p><strong>{language === 'vi' ? '3. Nghĩa vụ.' : '3. Obligations.'}</strong> {language === 'vi' ? 'Bên nhận sẽ giữ và duy trì Thông tin bảo mật một cách tuyệt mật nhất...' : 'The Receiving Party shall hold and maintain the Confidential Information in strictest confidence...'}</p>
                  <p><strong>{language === 'vi' ? '4. Thời hạn.' : '4. Term.'}</strong> {language === 'vi' ? 'Các nghĩa vụ bảo mật sẽ tồn tại trong khoảng thời gian' : 'The confidentiality obligations shall survive for a period of'} <span className="bg-lex-primary/10 px-1 rounded font-bold">{formData.confidentialityTerm}</span> {language === 'vi' ? 'kể từ Ngày có hiệu lực.' : 'from the Effective Date.'}</p>
                  <p><strong>{language === 'vi' ? '5. Luật điều chỉnh.' : '5. Governing Law.'}</strong> {language === 'vi' ? 'Thỏa thuận này sẽ được điều chỉnh bởi luật pháp của' : 'This Agreement shall be governed by the laws of'} <span className="bg-lex-primary/10 px-1 rounded font-bold">{formData.jurisdiction || (language === 'vi' ? "[Cơ quan tài phán]" : "[Jurisdiction]")}</span>.</p>
                </div>
                
                <div className="mt-12 grid grid-cols-2 gap-8">
                  <div>
                    <div className="border-b border-lex-text/30 pb-1 mb-2">{language === 'vi' ? 'Bởi:' : 'By:'}</div>
                    <div className="text-xs text-lex-text/50">{language === 'vi' ? 'Chữ ký ủy quyền' : 'Authorized Signature'}</div>
                  </div>
                  <div>
                    <div className="border-b border-lex-text/30 pb-1 mb-2">{language === 'vi' ? 'Bởi:' : 'By:'}</div>
                    <div className="text-xs text-lex-text/50">{language === 'vi' ? 'Chữ ký ủy quyền' : 'Authorized Signature'}</div>
                  </div>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  )
}
