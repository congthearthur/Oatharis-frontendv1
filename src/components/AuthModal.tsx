import React, { useState } from 'react'
import { supabase } from '../lib/supabase'
import { useLanguage } from '../lib/i18n'
import { Scale, X, Loader2 } from 'lucide-react'
import { Button } from './ui/button'

interface Props {
  onClose: () => void
}

function GoogleIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true">
      <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
      <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
      <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z" />
      <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
    </svg>
  )
}

export function AuthModal({ onClose }: Props) {
  const { language } = useLanguage()
  const [mode, setMode] = useState<'signin' | 'signup'>('signin')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [name, setName] = useState('')
  const [loading, setLoading] = useState(false)
  const [googleLoading, setGoogleLoading] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')

  const handleGoogleSignIn = async () => {
    setGoogleLoading(true)
    setError('')
    const { error } = await supabase.auth.signInWithOAuth({
      provider: 'google',
      options: {
        redirectTo: window.location.origin,
      },
    })
    if (error) {
      setError(error.message)
      setGoogleLoading(false)
    }
    // On success, Supabase redirects — no need to close modal manually
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    setSuccess('')
    setLoading(true)

    try {
      if (mode === 'signup') {
        const { error } = await supabase.auth.signUp({
          email,
          password,
          options: { data: { name } },
        })
        if (error) throw error
        setSuccess(language === 'vi'
          ? 'Tài khoản đã được tạo! Vui lòng kiểm tra email để xác minh.'
          : 'Account created! Check your email to verify.')
      } else {
        const { error } = await supabase.auth.signInWithPassword({ email, password })
        if (error) throw error
        onClose()
      }
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Something went wrong')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      {/* Backdrop */}
      <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={onClose} />

      {/* Modal */}
      <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-md mx-4 overflow-hidden">
        {/* Header */}
        <div className="bg-lex-primary px-8 pt-8 pb-6 text-white text-center">
          <Scale className="h-8 w-8 mx-auto mb-3 text-white/80" />
          <h2 className="font-serif text-2xl mb-1">Oatharis</h2>
          <p className="text-white/70 text-sm">
            {mode === 'signin'
              ? (language === 'vi' ? 'Đăng nhập vào tài khoản của bạn' : 'Sign in to your account')
              : (language === 'vi' ? 'Tạo tài khoản miễn phí' : 'Create your free account')}
          </p>
        </div>

        {/* Close */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-white/60 hover:text-white transition-colors"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="px-8 py-6 space-y-4">
          {/* Google button */}
          <button
            type="button"
            onClick={handleGoogleSignIn}
            disabled={googleLoading}
            className="w-full flex items-center justify-center gap-3 px-4 py-2.5 rounded-lg border border-lex-border bg-white hover:bg-lex-bg transition-colors text-sm font-medium text-lex-text shadow-sm disabled:opacity-60"
          >
            {googleLoading
              ? <Loader2 className="h-4 w-4 animate-spin" />
              : <GoogleIcon />}
            {language === 'vi' ? 'Tiếp tục với Google' : 'Continue with Google'}
          </button>

          {/* Divider */}
          <div className="flex items-center gap-3">
            <div className="flex-1 h-px bg-lex-border" />
            <span className="text-xs text-lex-text/40 uppercase tracking-wider">
              {language === 'vi' ? 'hoặc' : 'or'}
            </span>
            <div className="flex-1 h-px bg-lex-border" />
          </div>

          {/* Email/password form */}
          <form onSubmit={handleSubmit} className="space-y-4">
            {mode === 'signup' && (
              <div className="space-y-1.5">
                <label className="text-sm font-medium text-lex-text">
                  {language === 'vi' ? 'Họ và tên' : 'Full name'}
                </label>
                <input
                  type="text"
                  value={name}
                  onChange={e => setName(e.target.value)}
                  required
                  className="w-full rounded-lg border border-lex-border px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-lex-primary/20 focus:border-lex-primary"
                  placeholder={language === 'vi' ? 'Nguyễn Văn A' : 'John Doe'}
                />
              </div>
            )}

            <div className="space-y-1.5">
              <label className="text-sm font-medium text-lex-text">Email</label>
              <input
                type="email"
                value={email}
                onChange={e => setEmail(e.target.value)}
                required
                className="w-full rounded-lg border border-lex-border px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-lex-primary/20 focus:border-lex-primary"
                placeholder="you@example.com"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-sm font-medium text-lex-text">
                {language === 'vi' ? 'Mật khẩu' : 'Password'}
              </label>
              <input
                type="password"
                value={password}
                onChange={e => setPassword(e.target.value)}
                required
                minLength={6}
                className="w-full rounded-lg border border-lex-border px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-lex-primary/20 focus:border-lex-primary"
                placeholder="••••••••"
              />
            </div>

            {error && (
              <p className="text-sm text-red-600 bg-red-50 border border-red-200 rounded-lg px-4 py-2.5">
                {error}
              </p>
            )}
            {success && (
              <p className="text-sm text-green-700 bg-green-50 border border-green-200 rounded-lg px-4 py-2.5">
                {success}
              </p>
            )}

            <Button type="submit" className="w-full" disabled={loading}>
              {loading
                ? <Loader2 className="h-4 w-4 animate-spin" />
                : mode === 'signin'
                  ? (language === 'vi' ? 'Đăng nhập' : 'Sign in')
                  : (language === 'vi' ? 'Tạo tài khoản' : 'Create account')}
            </Button>

            <p className="text-center text-sm text-lex-text/60">
              {mode === 'signin'
                ? (language === 'vi' ? 'Chưa có tài khoản?' : "Don't have an account?")
                : (language === 'vi' ? 'Đã có tài khoản?' : 'Already have an account?')}
              {' '}
              <button
                type="button"
                onClick={() => { setMode(m => m === 'signin' ? 'signup' : 'signin'); setError(''); setSuccess('') }}
                className="text-lex-primary font-medium hover:underline"
              >
                {mode === 'signin'
                  ? (language === 'vi' ? 'Đăng ký' : 'Sign up')
                  : (language === 'vi' ? 'Đăng nhập' : 'Sign in')}
              </button>
            </p>
          </form>
        </div>
      </div>
    </div>
  )
}
