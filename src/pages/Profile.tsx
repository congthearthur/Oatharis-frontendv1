import React, { useState, useEffect } from "react"
import { Link } from "react-router-dom"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { User, Settings, FileText, MessageSquare, Calendar, LogOut, ChevronRight, Download, Eye, Trash2 } from "lucide-react"
import { useLanguage } from "../lib/i18n"
import { useAuth } from "../lib/auth"
import { AuthModal } from "../components/AuthModal"
import {
  getProfile, fetchProfile, saveProfile,
  getChats, fetchChats, deleteChat,
  getDocuments, fetchDocuments, deleteDocument,
  type UserProfile, type StoredChat, type StoredDocument,
} from "../lib/store"

export function Profile() {
  const { language } = useLanguage()
  const { user, loading, signOut } = useAuth()
  const [showAuth, setShowAuth] = useState(false)
  const [activeTab, setActiveTab] = useState("documents")

  const [profile, setProfile] = useState<UserProfile>(getProfile)
  const [chats, setChats] = useState<StoredChat[]>(getChats)
  const [documents, setDocuments] = useState<StoredDocument[]>(getDocuments)
  const [saveMsg, setSaveMsg] = useState("")

  // Refresh from Supabase when tab opens (falls back to localStorage if no session)
  useEffect(() => {
    fetchProfile().then(setProfile)
    fetchChats().then(setChats)
    fetchDocuments().then(setDocuments)
  }, [activeTab])

  // Not signed in — show gate
  if (!loading && !user) {
    return (
      <div className="min-h-screen bg-lex-bg flex items-center justify-center px-4">
        <div className="text-center max-w-sm">
          <div className="h-20 w-20 bg-lex-primary/10 rounded-full flex items-center justify-center mx-auto mb-6">
            <User className="h-10 w-10 text-lex-primary/40" />
          </div>
          <h2 className="font-serif text-2xl text-lex-primary mb-2">
            {language === 'vi' ? 'Bạn chưa đăng nhập' : 'You\'re not signed in'}
          </h2>
          <p className="text-lex-text/60 text-sm mb-8">
            {language === 'vi'
              ? 'Đăng nhập để xem tài liệu, lịch sử trò chuyện và cài đặt tài khoản của bạn.'
              : 'Sign in to view your documents, chat history, and account settings.'}
          </p>
          <Button onClick={() => setShowAuth(true)} size="lg" className="w-full">
            {language === 'vi' ? 'Đăng nhập' : 'Sign in'}
          </Button>
        </div>
        {showAuth && <AuthModal onClose={() => setShowAuth(false)} />}
      </div>
    )
  }

  const handleSaveProfile = () => {
    saveProfile(profile)
    setSaveMsg(language === 'vi' ? "Đã lưu!" : "Saved!")
    setTimeout(() => setSaveMsg(""), 2000)
  }

  const handleDeleteChat = (id: string) => {
    deleteChat(id)
    // Also remove from full session storage
    try {
      const raw = localStorage.getItem("lex_chat_sessions")
      if (raw) {
        const sessions = JSON.parse(raw).filter((s: { id: string }) => s.id !== id)
        localStorage.setItem("lex_chat_sessions", JSON.stringify(sessions))
      }
    } catch {}
    setChats(getChats())
  }

  const handleDeleteDocument = (id: string) => {
    deleteDocument(id)
    setDocuments(getDocuments())
  }

  const formatDate = (iso: string) => {
    try {
      return new Date(iso).toLocaleDateString(
        language === 'vi' ? 'vi-VN' : 'en-GB',
        { year: 'numeric', month: 'short', day: 'numeric' }
      )
    } catch { return iso }
  }

  const isProfileEmpty = !profile.name && !profile.email

  return (
    <div className="min-h-screen bg-lex-bg py-12">
      <div className="container mx-auto px-4 md:px-8 max-w-6xl">
        <div className="flex flex-col md:flex-row gap-8">

          {/* Sidebar */}
          <aside className="w-full md:w-64 shrink-0 space-y-6">
            <Card className="border-lex-border shadow-sm overflow-hidden">
              <div className="bg-lex-primary p-6 text-center text-white relative">
                <div className="absolute top-4 right-4 bg-white/20 px-2 py-1 rounded text-[10px] font-bold uppercase tracking-wider">
                  {profile.plan || "Free"}
                </div>
                <div className="h-20 w-20 bg-white/10 rounded-full flex items-center justify-center mx-auto mb-4 border-2 border-white/20">
                  <User className="h-10 w-10 text-white" />
                </div>
                <h2 className="font-serif text-xl mb-1">
                  {profile.name || (language === 'vi' ? 'Người dùng' : 'User')}
                </h2>
                <p className="text-sm text-white/70">
                  {profile.email || (language === 'vi' ? 'Chưa thiết lập' : 'Not set')}
                </p>
              </div>
              <div className="p-4 space-y-1">
                {[
                  { key: 'documents', icon: FileText, label: language === 'vi' ? 'Tài liệu của tôi' : 'My Documents' },
                  { key: 'chats', icon: MessageSquare, label: language === 'vi' ? 'Lịch sử trò chuyện' : 'Chat History' },
                  { key: 'consultations', icon: Calendar, label: language === 'vi' ? 'Tư vấn' : 'Consultations' },
                  { key: 'settings', icon: Settings, label: language === 'vi' ? 'Cài đặt tài khoản' : 'Account Settings' },
                ].map(({ key, icon: Icon, label }) => (
                  <button
                    key={key}
                    className={`w-full flex items-center gap-3 px-4 py-2.5 rounded-lg text-sm font-medium transition-colors ${activeTab === key ? 'bg-lex-primary/10 text-lex-primary' : 'text-lex-text/70 hover:bg-lex-bg'}`}
                    onClick={() => setActiveTab(key)}
                  >
                    <Icon className="h-4 w-4" /> {label}
                  </button>
                ))}
              </div>
              <div className="p-4 border-t border-lex-border">
                <button onClick={signOut} className="w-full flex items-center gap-3 px-4 py-2.5 rounded-lg text-sm font-medium text-red-600 hover:bg-red-50 transition-colors">
                  <LogOut className="h-4 w-4" /> {language === 'vi' ? 'Đăng xuất' : 'Log Out'}
                </button>
              </div>
            </Card>
          </aside>

          {/* Main Content */}
          <main className="flex-1 space-y-6">

            {/* ── Documents ── */}
            {activeTab === 'documents' && (
              <div className="animate-in fade-in duration-300">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-2xl font-serif text-lex-primary">
                    {language === 'vi' ? 'Tài liệu của tôi' : 'My Documents'}
                  </h2>
                  <Link to="/contracts">
                    <Button size="sm">{language === 'vi' ? 'Tạo mới' : 'Create New'}</Button>
                  </Link>
                </div>

                {documents.length === 0 ? (
                  <EmptyState
                    icon={<FileText className="h-8 w-8 text-lex-primary/30" />}
                    title={language === 'vi' ? 'Chưa có tài liệu' : 'No documents yet'}
                    body={language === 'vi' ? 'Tài liệu bạn tạo hoặc phân tích sẽ xuất hiện ở đây.' : 'Documents you generate or analyze will appear here.'}
                    cta={language === 'vi' ? 'Tạo tài liệu đầu tiên' : 'Create your first document'}
                    href="/contracts"
                  />
                ) : (
                  <div className="bg-white border border-lex-border rounded-xl shadow-sm overflow-hidden">
                    <div className="grid grid-cols-12 gap-4 p-4 border-b border-lex-border bg-lex-bg/50 text-xs font-semibold text-lex-text/50 uppercase tracking-wider">
                      <div className="col-span-6 md:col-span-5">{language === 'vi' ? 'Tên tài liệu' : 'Document Name'}</div>
                      <div className="col-span-3 hidden md:block">{language === 'vi' ? 'Ngày' : 'Date'}</div>
                      <div className="col-span-3 md:col-span-2">{language === 'vi' ? 'Trạng thái' : 'Status'}</div>
                      <div className="col-span-3 md:col-span-2 text-right">{language === 'vi' ? 'Hành động' : 'Actions'}</div>
                    </div>
                    <div className="divide-y divide-lex-border">
                      {documents.map(doc => (
                        <div key={doc.id} className="grid grid-cols-12 gap-4 p-4 items-center hover:bg-lex-bg/30 transition-colors">
                          <div className="col-span-6 md:col-span-5 flex items-center gap-3">
                            <div className="h-10 w-10 rounded bg-lex-primary/5 flex items-center justify-center shrink-0">
                              <FileText className="h-5 w-5 text-lex-primary" />
                            </div>
                            <div>
                              <span className="font-medium text-sm block truncate">{doc.title}</span>
                              <span className="text-xs text-lex-text/40 uppercase tracking-wide">{doc.type}</span>
                            </div>
                          </div>
                          <div className="col-span-3 hidden md:block text-sm text-lex-text/60">
                            {formatDate(doc.date)}
                          </div>
                          <div className="col-span-3 md:col-span-2">
                            <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${doc.status === 'Completed' ? 'bg-green-100 text-green-800' : 'bg-amber-100 text-amber-800'}`}>
                              {doc.status === 'Completed'
                                ? (language === 'vi' ? 'Hoàn thành' : 'Completed')
                                : (language === 'vi' ? 'Bản nháp' : 'Draft')}
                            </span>
                          </div>
                          <div className="col-span-3 md:col-span-2 flex items-center justify-end gap-1">
                            <Button
                              variant="ghost" size="icon"
                              className="h-8 w-8 text-red-400 hover:text-red-600 hover:bg-red-50"
                              onClick={() => handleDeleteDocument(doc.id)}
                              title={language === 'vi' ? 'Xóa' : 'Delete'}
                            >
                              <Trash2 className="h-4 w-4" />
                            </Button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* ── Chat History ── */}
            {activeTab === 'chats' && (
              <div className="animate-in fade-in duration-300">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-2xl font-serif text-lex-primary">
                    {language === 'vi' ? 'Lịch sử trò chuyện' : 'Chat History'}
                  </h2>
                  <Link to="/assistant">
                    <Button size="sm" variant="outline">
                      {language === 'vi' ? 'Đoạn chat mới' : 'New Chat'}
                    </Button>
                  </Link>
                </div>

                {chats.length === 0 ? (
                  <EmptyState
                    icon={<MessageSquare className="h-8 w-8 text-lex-primary/30" />}
                    title={language === 'vi' ? 'Chưa có cuộc trò chuyện' : 'No chats yet'}
                    body={language === 'vi' ? 'Các cuộc trò chuyện với trợ lý AI sẽ xuất hiện ở đây.' : 'Conversations with the AI assistant will appear here.'}
                    cta={language === 'vi' ? 'Bắt đầu trò chuyện' : 'Start a conversation'}
                    href="/assistant"
                  />
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {chats.map(chat => (
                      <Card key={chat.id} className="hover:border-lex-primary/50 transition-colors group cursor-pointer" onClick={() => window.location.href = `/assistant?chat=${chat.id}`}>
                        <CardHeader className="p-5 pb-0">
                          <div className="flex justify-between items-start mb-2">
                            <div className="h-8 w-8 rounded-full bg-lex-primary/10 flex items-center justify-center text-lex-primary">
                              <MessageSquare className="h-4 w-4" />
                            </div>
                            <div className="flex items-center gap-1">
                              <span className="text-xs text-lex-text/50">{formatDate(chat.date)}</span>
                              <Button
                                variant="ghost" size="icon"
                                className="h-7 w-7 text-red-400 hover:text-red-600 hover:bg-red-50 opacity-0 group-hover:opacity-100 transition-opacity"
                                onClick={(e: React.MouseEvent) => { e.stopPropagation(); handleDeleteChat(chat.id) }}
                              >
                                <Trash2 className="h-3.5 w-3.5" />
                              </Button>
                            </div>
                          </div>
                          <CardTitle className="text-base font-serif leading-snug group-hover:text-lex-primary transition-colors line-clamp-2">
                            {chat.title}
                          </CardTitle>
                        </CardHeader>
                        <CardContent className="p-5 pt-3">
                          <span className="text-sm text-lex-text/60 flex items-center gap-1 group-hover:text-lex-primary transition-colors">
                            {chat.messageCount} {language === 'vi' ? 'tin nhắn' : 'messages'}
                            <ChevronRight className="h-3 w-3" />
                          </span>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* ── Consultations ── */}
            {activeTab === 'consultations' && (
              <div className="animate-in fade-in duration-300">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-2xl font-serif text-lex-primary">
                    {language === 'vi' ? 'Tư vấn' : 'Consultations'}
                  </h2>
                  <Link to="/consult">
                    <Button size="sm">{language === 'vi' ? 'Đặt lịch' : 'Book'}</Button>
                  </Link>
                </div>
                <EmptyState
                  icon={<Calendar className="h-8 w-8 text-lex-primary/30" />}
                  title={language === 'vi' ? 'Chưa có lịch tư vấn' : 'No consultations yet'}
                  body={language === 'vi' ? 'Tham gia danh sách chờ để kết nối với luật sư đã xác minh.' : 'Join the waitlist to connect with a verified lawyer.'}
                  cta={language === 'vi' ? 'Tham gia danh sách chờ' : 'Join the waitlist'}
                  href="/consult"
                />
              </div>
            )}

            {/* ── Settings ── */}
            {activeTab === 'settings' && (
              <div className="animate-in fade-in duration-300">
                <h2 className="text-2xl font-serif text-lex-primary mb-6">
                  {language === 'vi' ? 'Cài đặt tài khoản' : 'Account Settings'}
                </h2>

                <Card className="mb-6">
                  <CardHeader>
                    <CardTitle className="text-lg">
                      {language === 'vi' ? 'Thông tin hồ sơ' : 'Profile Information'}
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <label className="text-sm font-medium text-lex-text">
                          {language === 'vi' ? 'Họ và tên' : 'Full Name'}
                        </label>
                        <input
                          type="text"
                          value={profile.name}
                          onChange={e => setProfile(p => ({ ...p, name: e.target.value }))}
                          className="w-full rounded-lg border border-lex-border px-4 py-2 focus:outline-none focus:ring-2 focus:ring-lex-primary/20 focus:border-lex-primary"
                          placeholder={language === 'vi' ? 'Nguyễn Văn A' : 'John Doe'}
                        />
                      </div>
                      <div className="space-y-2">
                        <label className="text-sm font-medium text-lex-text">
                          {language === 'vi' ? 'Địa chỉ email' : 'Email Address'}
                        </label>
                        <input
                          type="email"
                          value={profile.email}
                          onChange={e => setProfile(p => ({ ...p, email: e.target.value }))}
                          className="w-full rounded-lg border border-lex-border px-4 py-2 focus:outline-none focus:ring-2 focus:ring-lex-primary/20 focus:border-lex-primary"
                          placeholder="you@example.com"
                        />
                      </div>
                      <div className="space-y-2">
                        <label className="text-sm font-medium text-lex-text">
                          {language === 'vi' ? 'Công ty (Tùy chọn)' : 'Company (Optional)'}
                        </label>
                        <input
                          type="text"
                          value={profile.company}
                          onChange={e => setProfile(p => ({ ...p, company: e.target.value }))}
                          className="w-full rounded-lg border border-lex-border px-4 py-2 focus:outline-none focus:ring-2 focus:ring-lex-primary/20 focus:border-lex-primary"
                          placeholder={language === 'vi' ? 'Tên công ty' : 'Company name'}
                        />
                      </div>
                    </div>
                    <div className="flex items-center gap-3 mt-4">
                      <Button onClick={handleSaveProfile}>
                        {language === 'vi' ? 'Lưu thay đổi' : 'Save Changes'}
                      </Button>
                      {saveMsg && (
                        <span className="text-sm text-green-600 font-medium">{saveMsg}</span>
                      )}
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg">
                      {language === 'vi' ? 'Gói đăng ký' : 'Subscription Plan'}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="flex items-center justify-between p-4 border border-lex-primary/20 bg-lex-primary/5 rounded-xl">
                      <div>
                        <h3 className="font-semibold text-lex-primary mb-1">Oatharis {profile.plan || "Free"}</h3>
                        <p className="text-sm text-lex-text/70">
                          {language === 'vi' ? 'Tạo tài liệu không giới hạn và ưu tiên hỗ trợ AI.' : 'Unlimited document generation and priority AI support.'}
                        </p>
                      </div>
                      <Button variant="outline">{language === 'vi' ? 'Quản lý gói' : 'Manage Plan'}</Button>
                    </div>
                  </CardContent>
                </Card>
              </div>
            )}

          </main>
        </div>
      </div>
    </div>
  )
}

function EmptyState({
  icon, title, body, cta, href,
}: {
  icon: React.ReactNode
  title: string
  body: string
  cta: string
  href: string
}) {
  return (
    <div className="bg-white border border-lex-border rounded-xl shadow-sm p-12 text-center">
      <div className="flex justify-center mb-4">{icon}</div>
      <h3 className="font-serif text-lg text-lex-primary mb-2">{title}</h3>
      <p className="text-sm text-lex-text/60 mb-6 max-w-xs mx-auto">{body}</p>
      <Link to={href}>
        <Button variant="outline" size="sm">{cta}</Button>
      </Link>
    </div>
  )
}
