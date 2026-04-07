import { useState, useRef, useEffect } from "react"
import { useSearchParams } from "react-router-dom"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Send, Scale, MessageSquare, Info, ExternalLink, X, Plus, PanelLeft, ShieldCheck, MoreHorizontal, Star, Pencil, Trash2 } from "lucide-react"
import { useLanguage } from "../lib/i18n"
import { saveChat, deleteChat as deleteStoredChat } from "../lib/store"
import { apiFetch } from "../lib/api"

async function generateChatTitle(userMessage: string): Promise<string> {
  try {
    const res = await apiFetch("/api/chat-title", {
      method: "POST",
      body: JSON.stringify({ message: userMessage }),
    })
    const data = await res.json()
    return data.title || userMessage.substring(0, 30)
  } catch {
    return userMessage.length > 30 ? userMessage.substring(0, 30) + '...' : userMessage
  }
}

type Citation = { id: number; title: string; type: string; snippet: string; };
type Message = { id: number; role: "user" | "assistant"; text: string; citations?: Citation[] };
type ChatSession = { id: string; title: string; date: string; starred?: boolean; messages: Message[] };

export function Assistant() {
  const { language } = useLanguage()
  const [searchParams, setSearchParams] = useSearchParams()
  const [input, setInput] = useState("")
  const [isSidebarOpen, setIsSidebarOpen] = useState(true)
  const [activeCitations, setActiveCitations] = useState<Citation[]>([])
  const [isRightPanelOpen, setIsRightPanelOpen] = useState(false)
  
  const [chats, setChats] = useState<ChatSession[]>(() => {
    // Load full chat sessions from localStorage if available
    try {
      const raw = localStorage.getItem("lex_chat_sessions")
      if (raw) return JSON.parse(raw) as ChatSession[]
    } catch {}
    return []
  })
  
  const [currentChatId, setCurrentChatId] = useState<string | null>(() => {
    // Will be resolved after chats load; handled in useEffect below
    return null
  })
  const [openMenuId, setOpenMenuId] = useState<string | null>(null)
  const [renamingId, setRenamingId] = useState<string | null>(null)
  const [renameValue, setRenameValue] = useState("")
  const messagesEndRef = useRef<HTMLDivElement>(null)
  const messagesContainerRef = useRef<HTMLDivElement>(null)

  // Persist full chat sessions to localStorage whenever they change
  useEffect(() => {
    try { localStorage.setItem("lex_chat_sessions", JSON.stringify(chats)) } catch {}
    // Also sync index to store for Profile page
    chats.forEach(c => saveChat({
      id: c.id,
      title: c.title,
      date: c.date,
      messageCount: c.messages.length,
      starred: c.starred,
    }))
  }, [chats])

  // Open a specific chat when navigated from Profile (?chat=<id>)
  useEffect(() => {
    const chatId = searchParams.get("chat")
    if (chatId && chats.some(c => c.id === chatId)) {
      setCurrentChatId(chatId)
      setSearchParams({}, { replace: true })
    }
  }, [searchParams, chats, setSearchParams])

  const handleStar = (id: string) => {
    setChats(prev => prev.map(c => c.id === id ? { ...c, starred: !c.starred } : c))
    setOpenMenuId(null)
  }

  const handleRename = (id: string, currentTitle: string) => {
    setRenamingId(id)
    setRenameValue(currentTitle)
    setOpenMenuId(null)
  }

  const handleRenameSubmit = (id: string) => {
    if (renameValue.trim()) {
      setChats(prev => prev.map(c => c.id === id ? { ...c, title: renameValue.trim() } : c))
    }
    setRenamingId(null)
  }

  const handleDelete = (id: string) => {
    setChats(prev => prev.filter(c => c.id !== id))
    deleteStoredChat(id)
    if (currentChatId === id) setCurrentChatId(null)
    setOpenMenuId(null)
  }

  const currentChat = chats.find(c => c.id === currentChatId)
  const messages: Message[] = currentChat ? currentChat.messages : []

  const scrollToBottom = () => {
    if (messagesContainerRef.current) {
      messagesContainerRef.current.scrollTop = messagesContainerRef.current.scrollHeight
    }
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  const handleNewChat = () => {
    setCurrentChatId(null)
    setIsRightPanelOpen(false)
    setInput("")
  }

  const handleSelectChat = (id: string) => {
    setCurrentChatId(id)
    setIsRightPanelOpen(false)
  }

  const handleSend = async () => {
    if (!input.trim()) return

    const newUserMsg: Message = { id: Date.now(), role: "user", text: input, citations: [] }
    let activeChatId = currentChatId
    let updatedChats = [...chats]
    const userInput = input

    if (!activeChatId) {
      // Create new chat with temporary title, then generate a smart one
      activeChatId = Date.now().toString()
      const tempTitle = userInput.length > 30 ? userInput.substring(0, 30) + '...' : userInput
      const newChat: ChatSession = {
        id: activeChatId,
        title: tempTitle,
        date: language === 'vi' ? "Gần đây" : "Recent",
        messages: [newUserMsg]
      }
      updatedChats = [newChat, ...updatedChats]
      setChats(updatedChats)
      setCurrentChatId(activeChatId)
      // Generate smart title in background
      const chatIdForTitle = activeChatId
      generateChatTitle(userInput).then(smartTitle => {
        setChats(prev => prev.map(c => c.id === chatIdForTitle ? { ...c, title: smartTitle } : c))
      })
    } else {
      // Append to existing chat
      updatedChats = updatedChats.map(chat => {
        if (chat.id === activeChatId) {
          return { ...chat, messages: [...chat.messages, newUserMsg] }
        }
        return chat
      })
      setChats(updatedChats)
    }

    setInput("")

    // Call backend AI
    try {
      const res = await apiFetch("/api/chat", {
        method: "POST",
        body: JSON.stringify({ message: userInput, language }),
      })
      const data = await res.json()
      const newAssistantMsg: Message = {
        id: Date.now() + 1,
        role: "assistant",
        text: data.text || (language === 'vi' ? "Không thể tạo phản hồi." : "Could not generate a response."),
      }
      setChats(prevChats => prevChats.map(chat => {
        if (chat.id === activeChatId) {
          return { ...chat, messages: [...chat.messages, newAssistantMsg] }
        }
        return chat
      }))
    } catch {
      const newAssistantMsg: Message = {
        id: Date.now() + 1,
        role: "assistant",
        text: language === 'vi' ? "Đã xảy ra lỗi. Vui lòng thử lại." : "An error occurred. Please try again.",
      }
      setChats(prevChats => prevChats.map(chat => {
        if (chat.id === activeChatId) {
          return { ...chat, messages: [...chat.messages, newAssistantMsg] }
        }
        return chat
      }))
    }
  }

  const handleCitationClick = (citations: Citation[]) => {
    if (citations && citations.length > 0) {
      setActiveCitations(citations)
      setIsRightPanelOpen(true)
    }
  }

  // Group chats: starred first, then by date
  const starredChats = chats.filter(c => c.starred)
  const unstarredChats = chats.filter(c => !c.starred)
  const groupedChats: { label: string; chats: ChatSession[] }[] = []
  if (starredChats.length > 0) groupedChats.push({ label: language === 'vi' ? 'Đã gắn sao' : 'Starred', chats: starredChats })
  if (unstarredChats.length > 0) groupedChats.push({ label: language === 'vi' ? 'Gần đây' : 'Recents', chats: unstarredChats })

  return (
    <div className="flex h-[calc(100vh-5rem)] bg-white overflow-hidden font-sans">
      {/* Claude-like Left Sidebar */}
      <aside className={`transition-all duration-300 ease-in-out ${isSidebarOpen ? 'w-[260px] opacity-100' : 'w-0 opacity-0'} bg-[#F9F8F6] border-r border-lex-border flex flex-col shrink-0 overflow-hidden`}>
        <div className="p-3">
          <Button 
            onClick={handleNewChat}
            className="w-full justify-start gap-2 bg-transparent hover:bg-black/5 text-lex-text border-none shadow-none h-10 px-3" 
            variant="outline"
          >
            <div className="bg-white border border-lex-border rounded-md p-0.5 shadow-sm">
              <Plus className="h-4 w-4" />
            </div>
            <span className="font-medium">{language === 'vi' ? 'Đoạn chat mới' : 'New Chat'}</span>
          </Button>
        </div>
        
        <div className="flex-1 overflow-y-auto px-3 py-2 space-y-6" onClick={() => setOpenMenuId(null)}>
          {groupedChats.map(({ label, chats: groupChats }) => (
            <div key={label}>
              <h3 className="text-xs font-serif text-lex-text/60 px-3 mb-2 tracking-wide">{label}</h3>
              <div className="space-y-0.5">
                {groupChats.map(chat => (
                  <div key={chat.id} className="relative group/item">
                    {renamingId === chat.id ? (
                      <input
                        autoFocus
                        value={renameValue}
                        onChange={e => setRenameValue(e.target.value)}
                        onBlur={() => handleRenameSubmit(chat.id)}
                        onKeyDown={e => { if (e.key === 'Enter') handleRenameSubmit(chat.id); if (e.key === 'Escape') setRenamingId(null) }}
                        className="w-full px-3 py-2 text-sm rounded-lg border border-lex-primary/40 bg-white focus:outline-none"
                      />
                    ) : (
                      <button
                        onClick={() => handleSelectChat(chat.id)}
                        className={`w-full text-left px-3 py-2 text-sm rounded-lg transition-colors flex items-center justify-between ${currentChatId === chat.id ? 'bg-black/5 text-lex-text font-medium' : 'text-lex-text/80 hover:bg-black/5'}`}
                      >
                        <span className="truncate pr-2 flex items-center gap-1.5">
                          {chat.starred && <Star className="h-3 w-3 text-lex-primary/60 shrink-0 fill-lex-primary/40" />}
                          {chat.title}
                        </span>
                        <button
                          onClick={e => { e.stopPropagation(); setOpenMenuId(openMenuId === chat.id ? null : chat.id) }}
                          className="shrink-0 opacity-0 group-hover/item:opacity-100 p-0.5 rounded hover:bg-black/10 transition-opacity"
                        >
                          <MoreHorizontal className="h-4 w-4 text-lex-text/60" />
                        </button>
                      </button>
                    )}
                    {openMenuId === chat.id && (
                      <div
                        onClick={e => e.stopPropagation()}
                        className="absolute left-2 right-2 z-50 mt-1 bg-white rounded-xl shadow-lg border border-lex-border py-1 text-sm"
                      >
                        <button onClick={() => handleStar(chat.id)} className="w-full flex items-center gap-3 px-4 py-2.5 hover:bg-black/5 text-lex-text">
                          <Star className="h-4 w-4" /> {chat.starred ? (language === 'vi' ? 'Bỏ gắn sao' : 'Unstar') : (language === 'vi' ? 'Gắn sao' : 'Star')}
                        </button>
                        <button onClick={() => handleRename(chat.id, chat.title)} className="w-full flex items-center gap-3 px-4 py-2.5 hover:bg-black/5 text-lex-text">
                          <Pencil className="h-4 w-4" /> {language === 'vi' ? 'Đổi tên' : 'Rename'}
                        </button>
                        <div className="my-1 border-t border-lex-border/50" />
                        <button onClick={() => handleDelete(chat.id)} className="w-full flex items-center gap-3 px-4 py-2.5 hover:bg-red-50 text-red-600">
                          <Trash2 className="h-4 w-4" /> {language === 'vi' ? 'Xóa' : 'Delete'}
                        </button>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
        
        <div className="p-4 border-t border-lex-border/50 text-xs text-lex-text/50">
          {language === 'vi' ? 'Trợ lý AI Oatharis' : 'Oatharis AI Assistant'}
        </div>
      </aside>

      {/* Main Chat Area */}
      <main className="flex-1 flex flex-col min-w-0 bg-white relative">
        {/* Top Bar */}
        <header className="h-12 flex items-center px-4 shrink-0">
          {!isSidebarOpen && (
            <Button variant="ghost" size="icon" onClick={() => setIsSidebarOpen(true)} className="mr-2 h-8 w-8 text-lex-text/60 hover:text-lex-text hover:bg-black/5">
              <PanelLeft className="h-5 w-5" />
            </Button>
          )}
          {isSidebarOpen && (
            <Button variant="ghost" size="icon" onClick={() => setIsSidebarOpen(false)} className="mr-2 h-8 w-8 text-lex-text/60 hover:text-lex-text hover:bg-black/5 md:hidden">
              <PanelLeft className="h-5 w-5" />
            </Button>
          )}
          <div className="font-medium text-lex-text/80 text-sm">
            {currentChat ? currentChat.title : (language === 'vi' ? "Đoạn chat mới" : "New Chat")}
          </div>
        </header>

        <div ref={messagesContainerRef} className="flex-1 overflow-y-auto">
          {!currentChat || messages.length === 0 ? (
            <div className="max-w-3xl mx-auto px-4 pt-12 md:pt-24 pb-8 flex flex-col items-center justify-center min-h-full">
              <div className="h-16 w-16 bg-lex-primary/5 rounded-2xl flex items-center justify-center mb-6">
                <Scale className="h-8 w-8 text-lex-primary" />
              </div>
              <h1 className="text-2xl md:text-3xl font-serif text-lex-text mb-8 text-center">{language === 'vi' ? 'Hôm nay tôi có thể giúp gì cho bạn?' : 'How can I help you today?'}</h1>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 w-full max-w-3xl">
                <Card className="p-4 hover:bg-black/5 cursor-pointer transition-colors border-lex-border/60 shadow-none" onClick={() => setInput(language === 'vi' ? "Các yêu cầu chính để tuân thủ Nghị định 13/2023/NĐ-CP là gì?" : "What are the key requirements for Decree 13/2023/ND-CP compliance?")}>
                  <div className="text-lex-text/60 mb-2"><ShieldCheck className="h-5 w-5" /></div>
                  <p className="text-sm text-lex-text font-medium">{language === 'vi' ? 'Quyền riêng tư dữ liệu' : 'Data Privacy'}</p>
                  <p className="text-xs text-lex-text/60 mt-1">{language === 'vi' ? 'Các yêu cầu chính để tuân thủ Nghị định 13/2023/NĐ-CP là gì?' : 'What are the key requirements for Decree 13/2023/ND-CP compliance?'}</p>
                </Card>
                <Card className="p-4 hover:bg-black/5 cursor-pointer transition-colors border-lex-border/60 shadow-none" onClick={() => setInput(language === 'vi' ? "Các quy tắc chấm dứt hợp đồng với một nhân viên làm việc theo ý muốn là gì?" : "What are the rules for terminating an at-will employee?")}>
                  <div className="text-lex-text/60 mb-2"><MessageSquare className="h-5 w-5" /></div>
                  <p className="text-sm text-lex-text font-medium">{language === 'vi' ? 'Luật lao động' : 'Labor Law'}</p>
                  <p className="text-xs text-lex-text/60 mt-1">{language === 'vi' ? 'Các quy tắc chấm dứt hợp đồng với một nhân viên làm việc theo ý muốn là gì?' : 'What are the rules for terminating an at-will employee?'}</p>
                </Card>
                <Card className="p-4 hover:bg-black/5 cursor-pointer transition-colors border-lex-border/60 shadow-none" onClick={() => setInput(language === 'vi' ? "Giải thích sự khác biệt giữa tội nhẹ và trọng tội." : "Explain the difference between a misdemeanor and a felony.")}>
                  <div className="text-lex-text/60 mb-2"><Scale className="h-5 w-5" /></div>
                  <p className="text-sm text-lex-text font-medium">{language === 'vi' ? 'Luật hình sự' : 'Criminal Law'}</p>
                  <p className="text-xs text-lex-text/60 mt-1">{language === 'vi' ? 'Giải thích sự khác biệt giữa tội nhẹ và trọng tội.' : 'Explain the difference between a misdemeanor and a felony.'}</p>
                </Card>
              </div>
            </div>
          ) : (
            <div className="max-w-3xl mx-auto px-4 py-6 space-y-8">
              {messages.map((msg) => (
                <div key={msg.id} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                  {msg.role === 'assistant' && (
                    <div className="h-8 w-8 rounded-lg bg-[#F3F2EF] border border-lex-border flex items-center justify-center shrink-0 mr-4 mt-1">
                      <Scale className="h-4 w-4 text-lex-primary" />
                    </div>
                  )}
                  <div className={`max-w-[85%] ${msg.role === 'user' ? 'bg-[#F3F2EF] text-lex-text rounded-2xl px-5 py-3' : 'text-lex-text py-1'}`}>
                    <p className="leading-relaxed text-[15px] whitespace-pre-wrap">{msg.text}</p>
                    
                    {msg.citations && msg.citations.length > 0 && (
                      <div className="mt-4">
                        <button 
                          onClick={() => handleCitationClick(msg.citations!)}
                          className="text-xs font-medium text-lex-text/70 flex items-center gap-1.5 hover:text-lex-primary transition-colors bg-white border border-lex-border rounded-md px-2.5 py-1.5 shadow-sm"
                        >
                          <Info className="h-3.5 w-3.5" /> 
                          {msg.citations.length} {msg.citations.length === 1 ? (language === 'vi' ? 'Trích dẫn' : 'Citation') : (language === 'vi' ? 'Trích dẫn' : 'Citations')}
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              ))}
              <div ref={messagesEndRef} />
            </div>
          )}
        </div>

        {/* Input Area */}
        <div className="p-4 md:p-6 bg-white shrink-0">
          <div className="max-w-3xl mx-auto relative">
            <div className="relative rounded-2xl border border-lex-border bg-[#F9F8F6] shadow-sm focus-within:ring-1 focus-within:ring-lex-primary/30 focus-within:border-lex-primary/50 transition-all overflow-hidden">
              <textarea 
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && !e.shiftKey) {
                    e.preventDefault()
                    handleSend()
                  }
                }}
                placeholder={language === 'vi' ? "Nhắn tin cho Oatharis AI..." : "Message Oatharis AI..."}
                className="w-full resize-none bg-transparent px-4 py-4 pr-12 text-[15px] focus:outline-none min-h-[60px] max-h-[200px]"
                rows={1}
              />
              <div className="absolute right-3 bottom-3 flex items-center">
                <Button 
                  size="icon" 
                  className={`h-8 w-8 rounded-lg transition-colors ${input.trim() ? 'bg-lex-primary text-white hover:bg-lex-primary-hover' : 'bg-black/5 text-lex-text/30 hover:bg-black/5'}`}
                  onClick={handleSend}
                  disabled={!input.trim()}
                >
                  <Send className="h-4 w-4" />
                </Button>
              </div>
            </div>
            <p className="text-center text-xs text-lex-text/40 mt-3">
              {language === 'vi' ? 'Oatharis AI có thể mắc lỗi. Vui lòng xác minh các thông tin quan trọng.' : 'Oatharis AI can make mistakes. Please verify important information.'}
            </p>
          </div>
        </div>
      </main>

      {/* Right Panel - Citations */}
      {isRightPanelOpen && (
        <aside className="w-[320px] border-l border-lex-border bg-[#F9F8F6] flex flex-col shrink-0 animate-in slide-in-from-right-8 duration-300 absolute right-0 h-full md:relative z-20 shadow-xl md:shadow-none">
          <div className="h-12 border-b border-lex-border flex items-center justify-between px-4 bg-white shrink-0">
            <h3 className="font-medium text-sm text-lex-text flex items-center gap-2">
              <Info className="h-4 w-4 text-lex-text/60" /> {language === 'vi' ? 'Trích dẫn' : 'Citations'}
            </h3>
            <Button variant="ghost" size="icon" onClick={() => setIsRightPanelOpen(false)} className="h-8 w-8 text-lex-text/60 hover:text-lex-text">
              <X className="h-4 w-4" />
            </Button>
          </div>
          <div className="flex-1 overflow-y-auto p-4 space-y-4">
            {activeCitations.map((cite) => (
              <div key={cite.id} className="border border-lex-border rounded-xl overflow-hidden bg-white shadow-sm">
                <div className="p-3 border-b border-lex-border bg-black/5">
                  <span className="inline-block px-2 py-0.5 rounded text-[10px] font-semibold uppercase tracking-wider bg-white border border-lex-border text-lex-text/70 mb-2">
                    {cite.type}
                  </span>
                  <h4 className="text-sm font-semibold text-lex-text leading-tight">{cite.title}</h4>
                </div>
                <div className="p-4 font-serif text-sm text-lex-text/80 italic border-l-2 border-l-lex-primary/30">
                  "{cite.snippet}"
                </div>
                <div className="p-3 bg-black/5 border-t border-lex-border">
                  <a href="#" className="inline-flex items-center gap-1 text-lex-text/70 text-xs font-sans font-medium hover:text-lex-primary transition-colors">
                    {language === 'vi' ? 'Xem toàn văn' : 'View full text'} <ExternalLink className="h-3 w-3" />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </aside>
      )}
    </div>
  )
}
