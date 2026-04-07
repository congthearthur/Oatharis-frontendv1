import { Link } from "react-router-dom"
import { ArrowRight, BookOpen } from "lucide-react"
import { useLanguage } from "../lib/i18n"
import { blogPosts } from "../data/blogs"

export function Blog() {
  const { language } = useLanguage()
  const latest = blogPosts.slice(0, 3)

  return (
    <div className="min-h-screen bg-lex-bg">
      {/* Hero Panel */}
      <section className="py-24 md:py-32">
        <div className="container mx-auto px-4 md:px-8">
          <div className="mb-16">
            <p className="text-sm font-medium tracking-widest text-lex-primary/60 uppercase mb-4">
              {language === "vi" ? "Oatharis Xuất bản" : "Oatharis Publishing"}
            </p>
            <h1 className="text-6xl md:text-8xl font-serif text-lex-primary mb-6 leading-none">
              Blog
            </h1>
            <p className="text-xl text-lex-text/60 max-w-xl leading-relaxed">
              {language === "vi"
                ? "Phân tích pháp lý sâu sắc, cập nhật quy định và hướng dẫn thực tiễn từ Oatharis."
                : "Legal insights, regulatory updates, and practical guidance from Oatharis."}
            </p>
          </div>

          {/* Legal Updates Panel */}
          <Link to="/blog/legal-updates">
            <div className="group relative rounded-3xl overflow-hidden cursor-pointer">
              <div className="h-[480px] md:h-[560px]">
                <img
                  src="https://images.unsplash.com/photo-1450101499163-c8848c66ca85?auto=format&fit=crop&q=80"
                  alt=""
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.02]"
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-lex-primary/90 via-lex-primary/40 to-transparent" />
              <div className="absolute inset-0 flex flex-col justify-end p-10 md:p-14">
                <div className="flex items-center gap-2 mb-4">
                  <BookOpen className="h-4 w-4 text-white/70" />
                  <span className="text-white/70 text-sm font-medium tracking-wide uppercase">
                    {language === "vi" ? "Danh mục" : "Category"}
                  </span>
                </div>
                <h2 className="text-5xl md:text-6xl font-serif text-white mb-4 leading-tight">
                  {language === "vi" ? "Cập nhật Pháp lý" : "Legal Updates"}
                </h2>
                <p className="text-white/80 text-lg max-w-2xl mb-6 leading-relaxed">
                  {language === "vi"
                    ? "Đọc các diễn biến quy định mới nhất, tóm tắt thực tiễn và hàm ý cho doanh nghiệp và cá nhân."
                    : "Read the latest regulatory developments, practical summaries, and implications for businesses and individuals."}
                </p>
                <div className="flex items-center gap-2 text-white group-hover:gap-4 transition-all duration-300">
                  <span className="font-medium">
                    {language === "vi" ? "Khám phá tất cả bài viết" : "Explore all articles"}
                  </span>
                  <ArrowRight className="h-5 w-5" />
                </div>
              </div>
            </div>
          </Link>
        </div>
      </section>

      {/* Latest Articles Strip */}
      <section className="pb-24">
        <div className="container mx-auto px-4 md:px-8">
          <div className="flex items-center justify-between mb-10">
            <h2 className="text-2xl font-serif text-lex-primary">
              {language === "vi" ? "Bài viết mới nhất" : "Latest Articles"}
            </h2>
            <Link
              to="/blog/legal-updates"
              className="text-sm font-medium text-lex-primary/60 hover:text-lex-primary transition-colors flex items-center gap-1.5"
            >
              {language === "vi" ? "Xem tất cả" : "View all"}
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {latest.map((post) => (
              <Link key={post.slug} to={`/blog/legal-updates/${post.slug}`}>
                <article className="group rounded-2xl overflow-hidden border border-lex-border bg-white hover:shadow-lg transition-all duration-300 h-full flex flex-col">
                  <div
                    className="h-44 bg-cover bg-center overflow-hidden"
                    style={{ backgroundImage: `url(${post.coverImage})` }}
                  >
                    <div className="h-full w-full bg-lex-primary/20 group-hover:bg-lex-primary/10 transition-colors duration-300" />
                  </div>
                  <div className="p-6 flex flex-col flex-1">
                    <div className="flex items-center gap-3 mb-3">
                      <span className="text-xs text-lex-text/50">
                        {new Date(post.publishedAt).toLocaleDateString(
                          language === "vi" ? "vi-VN" : "en-GB",
                          { year: "numeric", month: "long", day: "numeric" }
                        )}
                      </span>
                      <span className="text-lex-border">·</span>
                      <span className="text-xs text-lex-text/50">
                        {post.readingTime} {language === "vi" ? "phút đọc" : "min read"}
                      </span>
                    </div>
                    <h3 className="font-serif text-lg text-lex-primary leading-snug mb-2 line-clamp-2">
                      {language === "vi" ? post.titleVi : post.title}
                    </h3>
                    <p className="text-sm text-lex-text/60 line-clamp-2 mt-auto pt-3">
                      {language === "vi" ? post.summaryVi : post.summary}
                    </p>
                  </div>
                </article>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
