import { useParams, Link, Navigate } from "react-router-dom"
import { Clock, ArrowRight, ArrowLeft, CheckCircle2 } from "lucide-react"
import { useLanguage } from "../lib/i18n"
import { blogPosts } from "../data/blogs"

export function BlogArticle() {
  const { slug } = useParams<{ slug: string }>()
  const { language } = useLanguage()

  const post = blogPosts.find((p) => p.slug === slug)
  if (!post) return <Navigate to="/blog/legal-updates" replace />

  const related = blogPosts.filter((p) => post.relatedPosts.includes(p.slug))

  return (
    <div className="min-h-screen bg-lex-bg">
      {/* Hero */}
      <div className="relative h-[480px] md:h-[560px] overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${post.coverImage})` }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-lex-primary via-lex-primary/60 to-lex-primary/20" />
        <div className="relative h-full flex flex-col justify-end container mx-auto px-4 md:px-8 pb-12 md:pb-16">
          <Link
            to="/blog/legal-updates"
            className="inline-flex items-center gap-1.5 text-white/60 hover:text-white/90 text-sm mb-8 transition-colors"
          >
            <ArrowLeft className="h-4 w-4" />
            {language === "vi" ? "Cập nhật Pháp lý" : "Legal Updates"}
          </Link>

          <div className="flex flex-wrap gap-2 mb-5">
            {(language === "vi" ? post.tagsVi : post.tags).map((tag) => (
              <span
                key={tag}
                className="text-xs bg-white/15 backdrop-blur-sm text-white border border-white/20 rounded-full px-3 py-1"
              >
                {tag}
              </span>
            ))}
          </div>

          <h1 className="text-4xl md:text-6xl font-serif text-white leading-tight max-w-4xl mb-6">
            {language === "vi" ? post.titleVi : post.title}
          </h1>

          <div className="flex items-center gap-4 text-white/60 text-sm">
            <span>
              {new Date(post.publishedAt).toLocaleDateString(
                language === "vi" ? "vi-VN" : "en-GB",
                { year: "numeric", month: "long", day: "numeric" }
              )}
            </span>
            <span className="text-white/30">·</span>
            <span className="flex items-center gap-1.5">
              <Clock className="h-3.5 w-3.5" />
              {post.readingTime} {language === "vi" ? "phút đọc" : "min read"}
            </span>
          </div>
        </div>
      </div>

      {/* Article Body */}
      <article className="container mx-auto px-4 md:px-8 py-16 max-w-3xl">
        {/* Intro */}
        <p className="text-xl md:text-2xl text-lex-text/70 leading-relaxed mb-16 font-light border-l-4 border-lex-primary/20 pl-6">
          {language === "vi" ? post.introVi : post.intro}
        </p>

        {/* Section 1 */}
        <section className="mb-14">
          <div className="flex items-center gap-3 mb-5">
            <span className="text-xs font-medium tracking-widest text-lex-primary/50 uppercase">01</span>
            <div className="h-px flex-1 bg-lex-border" />
          </div>
          <h2 className="text-3xl md:text-4xl font-serif text-lex-primary mb-6 leading-tight">
            {language === "vi" ? post.section1TitleVi : post.section1Title}
          </h2>
          <p className="text-lex-text/80 leading-8 text-lg">
            {language === "vi" ? post.whatIsThisAboutVi : post.whatIsThisAbout}
          </p>
        </section>

        {/* Section 2 */}
        <section className="mb-14">
          <div className="flex items-center gap-3 mb-5">
            <span className="text-xs font-medium tracking-widest text-lex-primary/50 uppercase">02</span>
            <div className="h-px flex-1 bg-lex-border" />
          </div>
          <h2 className="text-3xl md:text-4xl font-serif text-lex-primary mb-6 leading-tight">
            {language === "vi" ? post.section2TitleVi : post.section2Title}
          </h2>
          <p className="text-lex-text/80 leading-8 text-lg">
            {language === "vi" ? post.risksAndGapsVi : post.risksAndGaps}
          </p>
        </section>

        {/* Section 3 */}
        <section className="mb-16">
          <div className="flex items-center gap-3 mb-5">
            <span className="text-xs font-medium tracking-widest text-lex-primary/50 uppercase">03</span>
            <div className="h-px flex-1 bg-lex-border" />
          </div>
          <h2 className="text-3xl md:text-4xl font-serif text-lex-primary mb-6 leading-tight">
            {language === "vi" ? post.section3TitleVi : post.section3Title}
          </h2>
          <ul className="space-y-4">
            {(language === "vi" ? post.keyFactorsVi : post.keyFactors).map((factor, i) => (
              <li key={i} className="flex items-start gap-4">
                <CheckCircle2 className="h-5 w-5 text-lex-primary shrink-0 mt-1" />
                <span className="text-lex-text/80 leading-7 text-base">{factor}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* CTA to AI */}
        <div className="rounded-2xl bg-lex-primary p-8 md:p-10 mb-16 text-white">
          <h3 className="font-serif text-2xl mb-3">
            {language === "vi" ? "Bạn có câu hỏi về quy định này?" : "Questions about this regulation?"}
          </h3>
          <p className="text-white/70 mb-6 leading-relaxed">
            {language === "vi"
              ? "Trợ lý AI của Oatharis được huấn luyện trên các văn bản pháp luật Việt Nam và có thể giúp bạn áp dụng điều này vào tình huống cụ thể của mình."
              : "Oatharis's AI Assistant is trained on Vietnamese legal texts and can help you apply this to your specific situation."}
          </p>
          <Link
            to="/assistant"
            className="inline-flex items-center gap-2 bg-white text-lex-primary font-medium rounded-full px-6 py-2.5 text-sm hover:bg-lex-muted transition-colors"
          >
            {language === "vi" ? "Hỏi Trợ lý AI" : "Ask the AI Assistant"}
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        {/* Related Reads */}
        {related.length > 0 && (
          <section>
            <h2 className="text-2xl font-serif text-lex-primary mb-6">
              {language === "vi" ? "Bài đọc liên quan" : "Related reads"}
            </h2>
            <div className="space-y-4">
              {related.map((item) => (
                <Link
                  key={item.slug}
                  to={`/blog/legal-updates/${item.slug}`}
                  className="group flex gap-5 rounded-2xl border border-lex-border bg-white p-5 hover:shadow-md hover:-translate-y-0.5 transition-all duration-200"
                >
                  <div
                    className="h-16 w-16 rounded-xl bg-cover bg-center shrink-0"
                    style={{ backgroundImage: `url(${item.coverImage})` }}
                  />
                  <div className="flex-1 min-w-0">
                    <h3 className="font-serif text-lg text-lex-primary leading-snug mb-1 line-clamp-2 group-hover:text-lex-primary-hover transition-colors">
                      {language === "vi" ? item.titleVi : item.title}
                    </h3>
                    <p className="text-sm text-lex-text/55 line-clamp-1">
                      {language === "vi" ? item.summaryVi : item.summary}
                    </p>
                  </div>
                  <ArrowRight className="h-4 w-4 text-lex-text/30 group-hover:text-lex-primary shrink-0 self-center transition-colors" />
                </Link>
              ))}
            </div>
          </section>
        )}
      </article>
    </div>
  )
}
