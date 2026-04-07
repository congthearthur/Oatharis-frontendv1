import { useState } from "react"
import { Link, useLocation } from "react-router-dom"
import { Button } from "./ui/button"
import { Scale, Menu, X, User, LogOut } from "lucide-react"
import { useLanguage } from "../lib/i18n"
import { useAuth } from "../lib/auth"
import { AuthModal } from "./AuthModal"

const navLinks = (language: string) => [
  { to: "/", label: language === 'vi' ? 'Trang chủ' : 'Home' },
  { to: "/about", label: language === 'vi' ? 'Về chúng tôi' : 'About' },
  { to: "/consult", label: language === 'vi' ? 'Tư vấn' : 'Consult' },
  { to: "/blog", label: "Blog" },
  { to: "/profile", label: language === 'vi' ? 'Hồ sơ' : 'Profile' },
]

export function Navbar() {
  const { language, toggleLanguage } = useLanguage()
  const { user, signOut } = useAuth()
  const { pathname } = useLocation()
  const [mobileOpen, setMobileOpen] = useState(false)
  const [showAuth, setShowAuth] = useState(false)
  const [showUserMenu, setShowUserMenu] = useState(false)

  const isActive = (to: string) =>
    to === "/" ? pathname === "/" : pathname.startsWith(to)

  const links = navLinks(language)

  return (
    <>
      <header className="sticky top-0 z-50 w-full border-b border-lex-border bg-lex-bg/80 backdrop-blur-md">
        <div className="container mx-auto flex h-20 items-center justify-between px-4 md:px-8">
          {/* Logo */}
          <div className="flex-1 flex justify-start">
            <Link to="/" className="flex items-center gap-2" onClick={() => setMobileOpen(false)}>
              <Scale className="h-8 w-8 text-lex-primary" />
              <span className="font-serif text-2xl font-semibold tracking-tight text-lex-primary">Oatharis</span>
            </Link>
          </div>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center justify-center gap-8 lg:gap-16 shrink-0">
            {links.map(({ to, label }) => (
              <Link
                key={to}
                to={to}
                className={`text-base font-medium transition-colors whitespace-nowrap ${
                  isActive(to)
                    ? "text-lex-primary border-b-2 border-lex-primary pb-0.5"
                    : "text-lex-text/70 hover:text-lex-primary"
                }`}
              >
                {label}
              </Link>
            ))}
          </nav>

          {/* Right side */}
          <div className="flex-1 flex justify-end items-center gap-3">
            <Button
              variant="outline"
              onClick={toggleLanguage}
              className="font-medium px-4 bg-white/50 hover:bg-white"
              title={language === 'vi' ? 'Switch to English' : 'Chuyển sang Tiếng Việt'}
            >
              <span className={language === 'vi' ? 'font-bold text-lex-primary' : 'text-lex-text/50'}>VN</span>
              <span className="mx-1.5 text-lex-border">/</span>
              <span className={language === 'en' ? 'font-bold text-lex-primary' : 'text-lex-text/50'}>EN</span>
            </Button>

            {/* Auth area */}
            {user ? (
              <div className="relative hidden md:block">
                <button
                  onClick={() => setShowUserMenu(p => !p)}
                  className="flex items-center gap-2 px-3 py-1.5 rounded-lg border border-lex-border bg-white/50 hover:bg-white transition-colors text-sm font-medium text-lex-primary"
                >
                  <div className="h-6 w-6 rounded-full bg-lex-primary/10 flex items-center justify-center">
                    <User className="h-3.5 w-3.5 text-lex-primary" />
                  </div>
                  <span className="max-w-[100px] truncate">
                    {user.user_metadata?.name || user.email?.split('@')[0]}
                  </span>
                </button>
                {showUserMenu && (
                  <div className="absolute right-0 top-full mt-2 w-48 bg-white border border-lex-border rounded-xl shadow-lg py-1 z-50">
                    <Link
                      to="/profile"
                      onClick={() => setShowUserMenu(false)}
                      className="flex items-center gap-2 px-4 py-2.5 text-sm text-lex-text/80 hover:bg-lex-bg transition-colors"
                    >
                      <User className="h-4 w-4" />
                      {language === 'vi' ? 'Hồ sơ' : 'Profile'}
                    </Link>
                    <button
                      onClick={() => { signOut(); setShowUserMenu(false) }}
                      className="w-full flex items-center gap-2 px-4 py-2.5 text-sm text-red-600 hover:bg-red-50 transition-colors"
                    >
                      <LogOut className="h-4 w-4" />
                      {language === 'vi' ? 'Đăng xuất' : 'Sign out'}
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <Button
                onClick={() => setShowAuth(true)}
                className="hidden md:flex"
                size="sm"
              >
                {language === 'vi' ? 'Đăng nhập' : 'Sign in'}
              </Button>
            )}

            {/* Hamburger — mobile only */}
            <button
              className="md:hidden p-2 rounded-lg text-lex-primary hover:bg-lex-primary/5 transition-colors"
              onClick={() => setMobileOpen(prev => !prev)}
              aria-label="Toggle menu"
            >
              {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>

        {/* Mobile drawer */}
        {mobileOpen && (
          <div className="md:hidden border-t border-lex-border bg-lex-bg/95 backdrop-blur-md">
            <nav className="container mx-auto px-4 py-4 flex flex-col gap-1">
              {links.map(({ to, label }) => (
                <Link
                  key={to}
                  to={to}
                  onClick={() => setMobileOpen(false)}
                  className={`px-4 py-3 rounded-lg text-base font-medium transition-colors ${
                    isActive(to)
                      ? "bg-lex-primary/8 text-lex-primary font-semibold"
                      : "text-lex-text/70 hover:text-lex-primary hover:bg-lex-primary/5"
                  }`}
                >
                  {label}
                </Link>
              ))}
              <div className="pt-2 border-t border-lex-border mt-2">
                {user ? (
                  <button
                    onClick={() => { signOut(); setMobileOpen(false) }}
                    className="w-full flex items-center gap-2 px-4 py-3 text-sm text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                  >
                    <LogOut className="h-4 w-4" />
                    {language === 'vi' ? 'Đăng xuất' : 'Sign out'}
                  </button>
                ) : (
                  <button
                    onClick={() => { setShowAuth(true); setMobileOpen(false) }}
                    className="w-full px-4 py-3 text-base font-medium text-lex-primary hover:bg-lex-primary/5 rounded-lg text-left transition-colors"
                  >
                    {language === 'vi' ? 'Đăng nhập' : 'Sign in'}
                  </button>
                )}
              </div>
            </nav>
          </div>
        )}
      </header>

      {showAuth && <AuthModal onClose={() => setShowAuth(false)} />}
    </>
  )
}
