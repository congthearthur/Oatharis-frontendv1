import { useState, useMemo } from "react"
import { Link } from "react-router-dom"
import { Search, ArrowRight, Clock, Tag } from "lucide-react"
import { useLanguage } from "../lib/i18n"
import { blogPosts } from "../data/blogs"

const ALL_TAGS_EN = ["All", "Data Privacy", "Labor Law", "Cybersecurity", "Compliance", "Vietnam Law", "Employment"]
const ALL_TAGS_VI = ["Tất cả", "Bảo mật dữ liệu", "Luật Lao Động", "An ninh mạng", "Tuân thủ", "Luật Việt Nam", "Việc làm"]

export function LegalUpdates() {
  const { language } = useLanguage()
  const [query, setQuery] = useState("")
  const [activeTag, setActiveTag] = useState("All")

  const tags = language === "vi" ? ALL_TAGS_VI : ALL_TAGS_EN

  const filteredPosts = useMemo(() => {
    const q = query.toLowerCase().trim()
    return blogPosts.filter((post) => {
      const matchesQuery =
        !q ||
        [
          post.title,
          post.titleVi,
          post.summary,
          post.summaryVi,
          post.intro,
          ...post.keywords,
          ...post.tags,
        ]
          .join(" ")
          .toLowerCase()
          .includes(q)

      const isAllTag = activeTag === "All" || activeTag === "Tất cả"
      const matchesTag =
        isAllTag ||
        post.tags.some((t) => t === activeTag) ||
        post.tagsVi.some((t) => t === activeTag)

      return matchesQuery && matchesTag
    })
  }, [query, activeTag])

  return (
    <div className="min-h-screen bg-lex-bg">
      {/* Header */}
      <div className="bg-lex-primary text-white py-20 md:py-28">
        <div className="container mx-auto px-4 md:px-8">
          <Link
            to="/blog"
            className="text-white/50 hover:text-white/80 text-sm font-medium mb-6 inline-flex items-center gap-1.5 transition-colors"
          >
            ← Blog
          </Link>
          <h1 className="text-5xl md:text-7xl font-serif mb-4 leading-tight">
            {language === "vi" ? "Cập nhật Pháp lý" : "Legal Updates"}
          </h1>
          <p className="text-white/70 text-lg max-w-2xl leading-relaxed">
            {language === "vi"
              ? "Duyệt tất cả bản cập nhật pháp lý đã xuất bản. Tìm kiếm theo quy định, vấn đề hoặc từ khóa."
              : "Browse all published legal updates. Search by regulation, issue, or keyword."}
          </p>
        </div>
      </div>

      {/* Search + Filter */}
      <div className="sticky top-20 z-30 bg-lex-bg/90 backdrop-blur-md border-b border-lex-border">
        <div className="container mx-auto px-4 md:px-8 py-4">
          <div className="flex flex-col md:flex-row gap-4 items-start md:items-center">
            {/* Search */}
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-lex-text/40" />
              <input
                type="text"
                placeholder={
                  language === "vi"
                    ? "Tìm kiếm cập nhật pháp lý..."
                    : "Search legal updates..."
                }
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                className="w-full rounded-full border border-lex-border bg-white pl-11 pr-5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-lex-primary/20 focus:border-lex-primary transition-all"
              />
            </div>

            {/* Tag pills */}
            <div className="flex items-center gap-2 flex-wrap">
              <Tag className="h-3.5 w-3.5 text-lex-text/40 shrink-0" />
              {tags.map((tag) => (
                <button
                  key={tag}
                  onClick={() => setActiveTag(tag)}
                  className={`rounded-full px-3.5 py-1 text-xs font-medium transition-all ${
                    activeTag === tag
                      ? "bg-lex-primary text-white"
                      : "bg-white border border-lex-border text-lex-text/70 hover:border-lex-primary hover:text-lex-primary"
                  }`}
                >
                  {tag}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Articles Grid */}
      <div className="container mx-auto px-4 md:px-8 py-16">
        {filteredPosts.length === 0 ? (
          <div className="text-center py-24 text-lex-text/40">
            <p className="text-xl font-serif mb-2">
              {language === "vi" ? "Không tìm thấy bài viết" : "No articles found"}
            </p>
            <p className="text-sm">
              {language === "vi"
                ? "Thử từ khóa khác hoặc xóa bộ lọc"
                : "Try a different keyword or clear the filter"}
            </p>
          </div>
        ) : (
          <>
            <p className="text-sm text-lex-text/50 mb-8">
              {filteredPosts.length}{" "}
              {language === "vi"
                ? `bài viết${query ? ` cho "${query}"` : ""}`
                : `article${filteredPosts.length !== 1 ? "s" : ""}${query ? ` for "${query}"` : ""}`}
            </p>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredPosts.map((post) => (
                <Link key={post.slug} to={`/blog/legal-updates/${post.slug}`}>
                  <article className="group rounded-3xl overflow-hidden border border-lex-border bg-white hover:shadow-xl hover:-translate-y-1 transition-all duration-300 h-full flex flex-col">
                    {/* Cover */}
                    <div className="relative h-56 overflow-hidden">
                      <div
                        className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-105"
                        style={{ backgroundImage: `url(${post.coverImage})` }}
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-lex-primary/70 to-transparent" />
                      <div className="absolute bottom-4 left-4 right-4">
                        <div className="flex flex-wrap gap-1.5">
                          {(language === "vi" ? post.tagsVi : post.tags).slice(0, 2).map((tag) => (
                            <span
                              key={tag}
                              className="text-xs bg-white/20 backdrop-blur-sm text-white rounded-full px-2.5 py-0.5"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>

                    {/* Content */}
                    <div className="p-6 flex flex-col flex-1">
                      <div className="flex items-center gap-3 text-xs text-lex-text/50 mb-3">
                        <span>
                          {new Date(post.publishedAt).toLocaleDateString(
                            language === "vi" ? "vi-VN" : "en-GB",
                            { year: "numeric", month: "long", day: "numeric" }
                          )}
                        </span>
                        <span className="text-lex-border">·</span>
                        <span className="flex items-center gap-1">
                          <Clock className="h-3 w-3" />
                          {post.readingTime} {language === "vi" ? "phút" : "min"}
                        </span>
                      </div>

                      <h2 className="font-serif text-xl text-lex-primary leading-snug mb-3 group-hover:text-lex-primary-hover transition-colors line-clamp-3">
                        {language === "vi" ? post.titleVi : post.title}
                      </h2>

                      <p className="text-sm text-lex-text/60 leading-relaxed line-clamp-3 mb-4 flex-1">
                        {language === "vi" ? post.summaryVi : post.summary}
                      </p>

                      <div className="flex items-center gap-1.5 text-sm font-medium text-lex-primary group-hover:gap-3 transition-all duration-200 mt-auto pt-4 border-t border-lex-border">
                        {language === "vi" ? "Đọc bài viết" : "Read article"}
                        <ArrowRight className="h-4 w-4" />
                      </div>
                    </div>
                  </article>
                </Link>
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  )
}
