/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BrowserRouter as Router, Routes, Route, useLocation } from "react-router-dom"
import { useEffect } from "react"
import { Navbar } from "./components/Navbar"
import { Footer } from "./components/Footer"
import { LegalDisclaimer } from "./components/LegalDisclaimer"
import { ErrorBoundary } from "./components/ErrorBoundary"
import { Home } from "./pages/Home"
import { Assistant } from "./pages/Assistant"
import { DocumentGen } from "./pages/DocumentGen"
import { Consultation } from "./pages/Consultation"
import { Profile } from "./pages/Profile"
import { About } from "./pages/About"
import { Regulations } from "./pages/Regulations"
import { Contracts } from "./pages/Contracts"
import { Blog } from "./pages/Blog"
import { LegalUpdates } from "./pages/LegalUpdates"
import { BlogArticle } from "./pages/BlogArticle"
import { LanguageProvider } from "./lib/i18n"
import { AuthProvider } from "./lib/auth"

function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])
  return null
}

export default function App() {
  return (
    <LanguageProvider>
      <AuthProvider>
      <Router>
        <ScrollToTop />
        <div className="flex flex-col min-h-screen">
          <Navbar />
          <LegalDisclaimer />
          <main className="flex-1">
            <ErrorBoundary>
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/about" element={<About />} />
                <Route path="/assistant" element={<Assistant />} />
                <Route path="/document/:type" element={<DocumentGen />} />
                <Route path="/consult" element={<Consultation />} />
                <Route path="/profile" element={<Profile />} />
                <Route path="/regulations" element={<Regulations />} />
                <Route path="/regulations/:area" element={<Regulations />} />
                <Route path="/contracts" element={<Contracts />} />
                <Route path="/blog" element={<Blog />} />
                <Route path="/blog/legal-updates" element={<LegalUpdates />} />
                <Route path="/blog/legal-updates/:slug" element={<BlogArticle />} />
                <Route path="*" element={<Home />} />
              </Routes>
            </ErrorBoundary>
          </main>
          <Footer />
        </div>
      </Router>
      </AuthProvider>
    </LanguageProvider>
  )
}
