import React, { useRef } from "react"
import {
  motion,
  useScroll,
  useTransform,
} from "motion/react"
import { useLanguage } from "../lib/i18n"

const steps = {
  en: [
    {
      number: "01",
      title: "Ask your legal question",
      body: "Chat with our specialized AI assistant about data privacy, labor, or criminal law.",
      side: "right" as const,
    },
    {
      number: "02",
      title: "Get grounded answers",
      body: "Receive detailed explanations supported by citable legal clauses and regulations.",
      side: "left" as const,
    },
    {
      number: "03",
      title: "Review regulations",
      body: "Explore key Vietnamese codes and decrees relevant to your inquiry.",
      side: "right" as const,
    },
    {
      number: "04",
      title: "Review and refine",
      body: "Iterate on your documents or ask follow-up questions for complete clarity.",
      side: "left" as const,
    },
    {
      number: "05",
      title: "Consult legal experts",
      body: "Need more assurance? Join our waitlist to connect with verified lawyers.",
      side: "right" as const,
    },
  ],
  vi: [
    {
      number: "01",
      title: "Đặt câu hỏi pháp lý của bạn",
      body: "Trò chuyện với trợ lý AI chuyên môn về quyền riêng tư dữ liệu, lao động hoặc luật hình sự.",
      side: "right" as const,
    },
    {
      number: "02",
      title: "Nhận câu trả lời có cơ sở",
      body: "Nhận giải thích chi tiết được hỗ trợ bởi các điều khoản và quy định pháp luật có thể trích dẫn.",
      side: "left" as const,
    },
    {
      number: "03",
      title: "Xem xét quy định",
      body: "Khám phá các bộ luật và nghị định chính của Việt Nam liên quan đến câu hỏi của bạn.",
      side: "right" as const,
    },
    {
      number: "04",
      title: "Xem xét và tinh chỉnh",
      body: "Lặp lại trên tài liệu của bạn hoặc đặt câu hỏi tiếp theo để hoàn toàn rõ ràng.",
      side: "left" as const,
    },
    {
      number: "05",
      title: "Tư vấn chuyên gia pháp lý",
      body: "Cần thêm sự đảm bảo? Tham gia danh sách chờ để kết nối với các luật sư đã được xác minh.",
      side: "right" as const,
    },
  ],
}

type Step = {
  number: string
  title: string
  body: string
  side: "left" | "right"
}

function StepItem({ step }: { step: Step; key?: React.Key }) {
  const isRight = step.side === "right"

  return (
    <div
      className="relative flex items-center justify-center"
      style={{ minHeight: "160px" }}
    >
      {/* Circle on the center line */}
      <motion.div
        className="absolute left-1/2 -translate-x-1/2 z-20 flex items-center justify-center rounded-full border-2 border-[#1a2b4b] bg-[#f9f8f6]"
        style={{ width: 52, height: 52 }}
        initial={{ scale: 0, opacity: 0 }}
        whileInView={{ scale: 1, opacity: 1 }}
        viewport={{ once: true, amount: 0.8 }}
        transition={{ type: "spring", stiffness: 280, damping: 22, delay: 0.05 }}
      >
        <span
          className="font-serif font-semibold text-sm tracking-widest"
          style={{ color: "#1a2b4b" }}
        >
          {step.number}
        </span>
      </motion.div>

      {/* Text card */}
      <div
        className={`w-full flex ${isRight ? "justify-end pl-[52%]" : "justify-start pr-[52%]"}`}
      >
        <motion.div
          className="max-w-xs px-6 py-5 rounded-2xl bg-white shadow-sm border border-[#e8e5de]"
          initial={{ opacity: 0, x: isRight ? 48 : -48 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94], delay: 0.18 }}
        >
          <h3
            className="font-serif font-semibold text-lg mb-1 leading-snug"
            style={{ color: "#1a2b4b" }}
          >
            {step.title}
          </h3>
          <p className="text-sm leading-relaxed" style={{ color: "#4a5568" }}>
            {step.body}
          </p>
        </motion.div>
      </div>
    </div>
  )
}

export function HowItWorks() {
  const { language } = useLanguage()
  const lineRef = useRef<HTMLDivElement>(null)
  const currentSteps: Step[] = steps[language as keyof typeof steps]

  const { scrollYProgress } = useScroll({
    target: lineRef,
    offset: ["start 78%", "end 10%"],
  })

  const lineScaleY = useTransform(scrollYProgress, [0, 1], [0, 1])

  return (
    <section
      className="relative py-28 px-4"
      style={{ backgroundColor: "#f9f8f6" }}
    >
      {/* Section heading */}
      <motion.div
        className="text-center mb-20"
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.8 }}
        transition={{ duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] }}
      >
        <h2
          className="font-serif text-4xl md:text-5xl font-semibold mb-4"
          style={{ color: "#1a2b4b" }}
        >
          {language === 'vi' ? 'Cách thức hoạt động' : 'How It Works'}
        </h2>
        <p className="text-base md:text-lg max-w-lg mx-auto" style={{ color: "#6b7280" }}>
          {language === 'vi'
            ? 'Một quy trình hợp lý được thiết kế để giúp bạn có được sự rõ ràng về pháp lý mà bạn cần, nhanh hơn.'
            : 'A streamlined process designed to help you get the legal clarity you need, faster.'}
        </p>
      </motion.div>

      {/* Timeline container */}
      <div ref={lineRef} className="relative max-w-3xl mx-auto">
        {/* Background track line */}
        <div
          className="absolute left-1/2 -translate-x-1/2 top-0 bottom-0 w-px"
          style={{ backgroundColor: "#d1cfc9" }}
        />

        {/* Animated fill line — draws as user scrolls */}
        <motion.div
          className="absolute left-1/2 -translate-x-1/2 top-0 w-px origin-top"
          style={{
            backgroundColor: "#1a2b4b",
            scaleY: lineScaleY,
            height: "100%",
          }}
        />

        {/* Steps */}
        <div className="flex flex-col gap-12 py-4">
          {currentSteps.map((step) => (
            <StepItem key={step.number} step={step} />
          ))}
        </div>
      </div>
    </section>
  )
}
