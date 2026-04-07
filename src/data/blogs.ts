/**
 * EDITORIAL / LEGAL REVIEW REQUIRED:
 * Content reflects regulations as of early 2026. Have a qualified Vietnamese
 * lawyer review accuracy before publishing, particularly penalty structures
 * and implementing guidance references which change frequently.
 */

export type BlogPost = {
  slug: string;
  title: string;
  titleVi: string;
  category: "Legal Updates";
  publishedAt: string;
  readingTime: number;
  summary: string;
  summaryVi: string;
  coverImage: string;
  tags: string[];
  tagsVi: string[];
  keywords: string[];
  intro: string;
  introVi: string;
  section1Title: string;
  section1TitleVi: string;
  whatIsThisAbout: string;
  whatIsThisAboutVi: string;
  section2Title: string;
  section2TitleVi: string;
  risksAndGaps: string;
  risksAndGapsVi: string;
  section3Title: string;
  section3TitleVi: string;
  keyFactors: string[];
  keyFactorsVi: string[];
  relatedPosts: string[];
};

export const blogPosts: BlogPost[] = [
  {
    slug: "decree-13-2023-personal-data-protection",
    title: "Decree 13 on Personal Data Protection: What Foreign Businesses Are Still Getting Wrong",
    titleVi: "Nghị Định 13 về Bảo vệ Dữ liệu Cá nhân: Những sai lầm doanh nghiệp nước ngoài vẫn mắc phải",
    category: "Legal Updates",
    publishedAt: "2026-03-15",
    readingTime: 7,
    summary:
      "Decree 13 applies to any organization processing Vietnamese citizens' data — wherever that processing takes place. Most foreign businesses have not fully internalized what that means in practice.",
    summaryVi:
      "Nghị Định 13 áp dụng cho bất kỳ tổ chức nào xử lý dữ liệu công dân Việt Nam — bất kể việc xử lý diễn ra ở đâu. Hầu hết doanh nghiệp nước ngoài chưa thực sự hiểu điều đó có nghĩa gì trong thực tế.",
    coverImage:
      "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&q=80",
    tags: ["Data Privacy", "Compliance", "Vietnam Law"],
    tagsVi: ["Bảo mật dữ liệu", "Tuân thủ", "Luật Việt Nam"],
    keywords: [
      "Decree 13",
      "PDPD",
      "personal data",
      "data protection",
      "Vietnam",
      "compliance",
      "privacy",
      "cross-border transfer",
      "consent",
    ],
    intro:
      "Decree 13/2023/NĐ-CP, in force since July 1, 2023, is Vietnam's first unified personal data protection regime. Its most consequential feature for foreign businesses is jurisdictional reach: the decree applies to any organization — Vietnamese or foreign — that processes the personal data of Vietnamese citizens, wherever that processing takes place. If you handle data about Vietnamese users or employees and your servers are in Singapore, you are still subject to this decree.",
    introVi:
      "Nghị Định 13/2023/NĐ-CP, có hiệu lực từ ngày 1 tháng 7 năm 2023, là chế độ bảo vệ dữ liệu cá nhân thống nhất đầu tiên của Việt Nam. Đặc điểm quan trọng nhất đối với doanh nghiệp nước ngoài là phạm vi tài phán: nghị định áp dụng cho bất kỳ tổ chức nào — Việt Nam hay nước ngoài — xử lý dữ liệu cá nhân của công dân Việt Nam, bất kể việc xử lý diễn ra ở đâu.",
    section1Title: "The framework, and why it applies to you regardless of where you are",
    section1TitleVi: "Khung pháp lý và lý do nó áp dụng cho bạn dù bạn ở đâu",
    whatIsThisAbout:
      "The framework introduces the now-familiar European-style distinction between basic personal data (name, date of birth, address, phone number) and sensitive personal data (health, financial, biometric, political, religious). It establishes formal processing roles — Controller, Processor, Controller-cum-Processor — each carrying distinct obligations. Explicit consent is required before collection; processing records must be maintained; a designated data protection responsible person is required.",
    whatIsThisAboutVi:
      "Khung pháp lý đưa ra phân biệt theo phong cách châu Âu giữa dữ liệu cá nhân cơ bản (tên, ngày sinh, địa chỉ, số điện thoại) và dữ liệu cá nhân nhạy cảm (sức khỏe, tài chính, sinh trắc học, chính trị, tôn giáo). Nó thiết lập các vai trò xử lý chính thức — Bên kiểm soát, Bên xử lý, Bên kiểm soát kiêm xử lý — mỗi bên có nghĩa vụ riêng biệt. Cần có sự đồng ý rõ ràng trước khi thu thập; phải duy trì hồ sơ xử lý; yêu cầu có người chịu trách nhiệm bảo vệ dữ liệu được chỉ định.",
    section2Title: "The gaps that remain, and where enforcement is focusing",
    section2TitleVi: "Những khoảng trống còn lại và trọng tâm thực thi",
    risksAndGaps:
      "Decree 13 resolved the fragmentation that previously plagued Vietnamese data law — provisions were scattered across the Cybersecurity Law and the Law on Information Technology with no coherent hierarchy. Several significant risks are now formally addressed: unauthorized cross-border transfers now require a risk impact assessment and Ministry of Public Security approval; breach notification is now mandatory within 72 hours of discovery.\n\nHowever, the decree leaves critical implementation questions open. There is no defined minimum retention period and no specification of required technical security standards — organizations must determine appropriate measures themselves, which in practice means \"appropriate\" is contestable in any enforcement action. The penalty structure for violations remains partially undefined pending further implementing guidance. This creates a compliance environment where organizations know the obligations but cannot fully quantify the downside of non-compliance.\n\nThe most common failures in practice: bundled consent buried in terms and conditions (not valid under Decree 13), absence of a Personal Data Protection Record, and undocumented cross-border transfers to group company servers abroad.",
    risksAndGapsVi:
      "Nghị Định 13 đã giải quyết sự phân tán trước đây trong luật dữ liệu Việt Nam. Một số rủi ro quan trọng hiện được quy định chính thức: chuyển dữ liệu xuyên biên giới trái phép hiện yêu cầu đánh giá tác động rủi ro và phê duyệt của Bộ Công an; thông báo vi phạm hiện là bắt buộc trong vòng 72 giờ kể từ khi phát hiện. Tuy nhiên, nghị định để ngỏ các câu hỏi triển khai quan trọng về thời hạn lưu trữ tối thiểu và tiêu chuẩn bảo mật kỹ thuật. Những sai lầm phổ biến nhất trong thực tế: đồng ý gói lẫn trong điều khoản dịch vụ, thiếu Hồ sơ Bảo vệ Dữ liệu Cá nhân, và chuyển dữ liệu xuyên biên giới không có tài liệu.",
    section3Title: "The obligations that require immediate attention",
    section3TitleVi: "Các nghĩa vụ cần chú ý ngay lập tức",
    keyFactors: [
      "Consent architecture — specific, informed, freely given. Pre-ticked boxes and bundled consent within general terms are invalid. This typically requires a redesign of data collection flows.",
      "Sensitive data handling — separate, explicit consent required; stricter processing conditions apply. Health, financial, and biometric data are in scope.",
      "Cross-border transfers — risk impact assessment required and filed with the Ministry of Public Security before transfer. Group company data sharing arrangements are not exempt.",
      "Personal Data Protection Record — mandatory documentation of all processing activities. This is the first thing an inspection will request.",
      "Data subject rights — 7 enumerated rights including access, correction, deletion, and objection. You need a process to receive and respond to these within required timeframes.",
      "Breach notification — 72 hours from discovery to authority notification. If you don't have an incident response procedure, you cannot meet this deadline.",
      "Territorial scope — no local presence required for the decree to apply. Foreign companies must assess their exposure proactively.",
    ],
    keyFactorsVi: [
      "Kiến trúc đồng ý — cụ thể, đầy đủ thông tin, tự nguyện. Hộp đã tích sẵn và đồng ý gói trong điều khoản chung là không hợp lệ.",
      "Xử lý dữ liệu nhạy cảm — yêu cầu đồng ý riêng biệt, rõ ràng; áp dụng điều kiện xử lý nghiêm ngặt hơn.",
      "Chuyển dữ liệu xuyên biên giới — yêu cầu đánh giá tác động rủi ro nộp cho Bộ Công an trước khi chuyển.",
      "Hồ sơ Bảo vệ Dữ liệu Cá nhân — tài liệu bắt buộc về tất cả hoạt động xử lý. Đây là thứ đầu tiên một cuộc thanh tra sẽ yêu cầu.",
      "Quyền của chủ thể dữ liệu — 7 quyền được liệt kê bao gồm quyền truy cập, chỉnh sửa, xóa và phản đối.",
      "Thông báo vi phạm — 72 giờ từ khi phát hiện đến khi thông báo cho cơ quan có thẩm quyền.",
      "Phạm vi lãnh thổ — không cần hiện diện tại địa phương để nghị định áp dụng. Doanh nghiệp nước ngoài phải chủ động đánh giá rủi ro.",
    ],
    relatedPosts: [
      "labor-code-2019-amendments-2024",
      "cybersecurity-law-circular-updates",
    ],
  },
  {
    slug: "labor-code-2019-amendments-2024",
    title: "Labor Code 2019: What Five Years of Enforcement Has Actually Taught Us",
    titleVi: "Bộ luật Lao Động 2019: Năm năm thực thi đã dạy chúng ta điều gì",
    category: "Legal Updates",
    publishedAt: "2026-02-28",
    readingTime: 6,
    summary:
      "The provisions are well understood. What is underestimated is how aggressively they are being enforced — and how procedural failures are creating liability even where the underlying decision was lawful.",
    summaryVi:
      "Các quy định đã được hiểu rõ. Điều bị đánh giá thấp là mức độ thực thi quyết liệt — và cách thức các vi phạm thủ tục đang tạo ra trách nhiệm pháp lý ngay cả khi quyết định cơ bản là hợp pháp.",
    coverImage:
      "https://images.unsplash.com/photo-1521791136064-7986c2920216?auto=format&fit=crop&q=80",
    tags: ["Labor Law", "Employment", "Vietnam Law"],
    tagsVi: ["Luật Lao Động", "Việc làm", "Luật Việt Nam"],
    keywords: [
      "labor code",
      "employment",
      "workers rights",
      "Vietnam",
      "termination",
      "probation",
      "overtime",
      "enforcement",
      "fixed-term contract",
    ],
    intro:
      "The Labor Code 2019 looked clear on paper. In practice, its implementation has been shaped by something the text couldn't fully anticipate: how labor inspectorates, courts, and arbitration councils have chosen to interpret it. That enforcement body now tells us more about your actual compliance exposure than the code itself does.",
    introVi:
      "Bộ luật Lao Động 2019 trông rõ ràng trên giấy tờ. Trong thực tế, việc triển khai đã được định hình bởi điều mà văn bản không thể dự đoán đầy đủ: cách các thanh tra lao động, tòa án và hội đồng trọng tài đã chọn để diễn giải nó. Tổng thể thực thi đó hiện nói lên nhiều hơn về mức độ rủi ro tuân thủ thực tế của bạn so với bản thân bộ luật.",
    section1Title: "The practical picture, five years in",
    section1TitleVi: "Bức tranh thực tế sau năm năm",
    whatIsThisAbout:
      "The headline changes — fixed-term contracts capped at two consecutive terms before mandatory conversion, revised probation ceilings (180 days for senior managers, 60 days for degree-level roles, 30 days for others), overtime limits of 200–300 hours annually depending on industry — are now well understood. What remains underestimated is how aggressively these provisions are being enforced, and where procedural failures are creating liability even where the substantive decision was lawful.",
    whatIsThisAboutVi:
      "Các thay đổi chính — hợp đồng có thời hạn bị giới hạn ở hai kỳ liên tiếp trước khi bắt buộc chuyển đổi, mức trần thử việc sửa đổi (180 ngày cho quản lý cấp cao, 60 ngày cho vị trí yêu cầu bằng đại học, 30 ngày cho các vị trí khác), giới hạn làm thêm giờ 200–300 giờ mỗi năm tùy ngành — hiện đã được hiểu rõ. Điều vẫn bị đánh giá thấp là mức độ thực thi quyết liệt các quy định này, và nơi mà các lỗi thủ tục đang tạo ra trách nhiệm pháp lý ngay cả khi quyết định thực chất là hợp pháp.",
    section2Title: "Where the real exposure lies",
    section2TitleVi: "Rủi ro thực sự nằm ở đâu",
    risksAndGaps:
      "The most litigated area is unlawful termination — and the pattern is instructive. Courts are consistently holding that procedural defects alone can render an otherwise justifiable termination unlawful. Failure to consult the employee representative body, defective notice periods, or inadequate disciplinary documentation are triggering reinstatement orders and back-pay liability even where the underlying grounds for dismissal were sound. The substantive decision is being overtaken by procedural failure.\n\nTwo structural gaps remain unresolved. First, the gig economy classification question — employee versus independent contractor — is actively contested and inconsistently adjudicated. Platforms and businesses using flexible workforce models are operating in genuine legal uncertainty. Second, the remote work provisions introduced in 2019 still lack implementing guidance on equipment obligations, home workspace occupational health standards, and employer monitoring rights. If you have remote workers, your arrangements are probably under-documented.\n\nOn social insurance: inspectorates are now cross-referencing payroll data with tax filings systematically. Under-reporting is no longer a low-detection risk.",
    risksAndGapsVi:
      "Lĩnh vực tranh tụng nhiều nhất là chấm dứt hợp đồng trái pháp luật — và quy luật rất rõ ràng. Tòa án liên tục giữ quan điểm rằng chỉ riêng các khiếm khuyết về thủ tục đã có thể khiến việc chấm dứt hợp đồng có lý do chính đáng trở nên trái pháp luật. Hai khoảng trống cơ cấu vẫn chưa được giải quyết: câu hỏi phân loại kinh tế gig và các quy định làm việc từ xa thiếu hướng dẫn triển khai. Về bảo hiểm xã hội: các thanh tra hiện đang đối chiếu dữ liệu lương với hồ sơ thuế một cách có hệ thống.",
    section3Title: "Where to focus your compliance attention",
    section3TitleVi: "Cần tập trung sự chú ý tuân thủ vào đâu",
    keyFactors: [
      "Fixed-term contract cycling — two consecutive terms maximum, then mandatory conversion to indefinite. Systematic renewal is the primary audit target.",
      "Termination procedure — consultation with the employee representative body is mandatory for economic restructuring; documentary trail must be complete before notice is served.",
      "Overtime consent and caps — overtime must be individually consensual; 40-hour monthly and 200–300-hour annual caps are hard limits, not targets.",
      "Probation duration — any excess over statutory maximums entitles the employee to full-contract benefits retroactively.",
      "Notice periods — 45 days (indefinite contracts), 30 days (fixed-term 12–36 months), 3 days (shorter fixed-term). Contractual variation downward is unenforceable.",
      "Social insurance base — contributions must reflect actual salary including allowances that form part of regular income. Payroll structuring to reduce the base is a primary inspectorate target.",
      "Unilateral termination by employees — this right cannot be contracted away. Penalty clauses attempting to do so are void.",
    ],
    keyFactorsVi: [
      "Luân chuyển hợp đồng có thời hạn — tối đa hai kỳ liên tiếp, sau đó bắt buộc chuyển thành vô thời hạn. Gia hạn có hệ thống là mục tiêu kiểm toán chính.",
      "Thủ tục chấm dứt hợp đồng — tham vấn với tổ chức đại diện người lao động là bắt buộc trong tái cơ cấu kinh tế; hồ sơ tài liệu phải đầy đủ trước khi gửi thông báo.",
      "Đồng ý và giới hạn làm thêm giờ — làm thêm giờ phải được từng cá nhân đồng ý; giới hạn 40 giờ/tháng và 200–300 giờ/năm là giới hạn cứng.",
      "Thời gian thử việc — bất kỳ sự vượt quá nào so với mức tối đa theo luật định đều cho phép người lao động hưởng đầy đủ quyền lợi hợp đồng hồi tố.",
      "Thời gian báo trước — 45 ngày (hợp đồng vô thời hạn), 30 ngày (hợp đồng có thời hạn 12–36 tháng), 3 ngày (hợp đồng có thời hạn ngắn hơn).",
      "Cơ sở bảo hiểm xã hội — đóng góp phải phản ánh lương thực tế bao gồm các khoản phụ cấp là một phần thu nhập thường xuyên.",
      "Đơn phương chấm dứt hợp đồng của người lao động — quyền này không thể bị từ bỏ theo hợp đồng. Các điều khoản phạt cố gắng làm điều đó là vô hiệu.",
    ],
    relatedPosts: [
      "decree-13-2023-personal-data-protection",
      "cybersecurity-law-circular-updates",
    ],
  },
  {
    slug: "cybersecurity-law-circular-updates",
    title: "Vietnam's Cybersecurity Law: The Compliance Tension Foreign Platforms Are Not Ready For",
    titleVi: "Luật An ninh mạng Việt Nam: Mâu thuẫn tuân thủ mà các nền tảng nước ngoài chưa sẵn sàng đối mặt",
    category: "Legal Updates",
    publishedAt: "2026-01-20",
    readingTime: 5,
    summary:
      "The 2025 circulars have removed the ambiguity that allowed organizations to defer compliance decisions. The enforcement environment has tightened, and the localization–Decree 13 tension has no clean answer yet.",
    summaryVi:
      "Các thông tư 2025 đã loại bỏ sự mơ hồ cho phép các tổ chức trì hoãn quyết định tuân thủ. Môi trường thực thi đã thắt chặt hơn, và mâu thuẫn giữa yêu cầu lưu trữ nội địa và Nghị Định 13 vẫn chưa có câu trả lời rõ ràng.",
    coverImage:
      "https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&q=80",
    tags: ["Cybersecurity", "Data Privacy", "Compliance"],
    tagsVi: ["An ninh mạng", "Bảo mật dữ liệu", "Tuân thủ"],
    keywords: [
      "cybersecurity law",
      "data localization",
      "Vietnam",
      "circular",
      "content removal",
      "incident reporting",
      "2025",
      "foreign platforms",
    ],
    intro:
      "Vietnam's Cybersecurity Law has been in force since 2019. For most of that period, the implementing detail that would make it practically enforceable was missing. The 2025 circulars have now changed that: data localization categories are more specifically defined, incident reporting formats are prescribed, and the list of service providers subject to the most stringent obligations has been expanded.",
    introVi:
      "Luật An ninh mạng Việt Nam có hiệu lực từ năm 2019. Trong phần lớn thời gian đó, chi tiết triển khai để làm cho nó có thể thực thi trong thực tế vẫn còn thiếu. Các thông tư 2025 đã thay đổi điều đó: các danh mục lưu trữ dữ liệu nội địa được định nghĩa cụ thể hơn, định dạng báo cáo sự cố được quy định, và danh sách nhà cung cấp dịch vụ phải tuân theo các nghĩa vụ nghiêm ngặt nhất đã được mở rộng.",
    section1Title: "A law that is now operational, not aspirational",
    section1TitleVi: "Một đạo luật hiện đã có hiệu lực thực thi, không còn chỉ là mục tiêu",
    whatIsThisAbout:
      "The law applies to any domestic or foreign organization providing services on telecommunications networks and the internet in Vietnam. Its core obligations — data localization for specified categories, content moderation within 24 hours of a government request, and cybersecurity incident reporting — are no longer abstract requirements. They are the basis for active enforcement actions.",
    whatIsThisAboutVi:
      "Luật áp dụng cho bất kỳ tổ chức trong nước hoặc nước ngoài nào cung cấp dịch vụ trên mạng viễn thông và internet tại Việt Nam. Các nghĩa vụ cốt lõi — lưu trữ dữ liệu nội địa cho các danh mục cụ thể, kiểm duyệt nội dung trong vòng 24 giờ theo yêu cầu của chính phủ, và báo cáo sự cố an ninh mạng — không còn là yêu cầu trừu tượng. Chúng là cơ sở cho các hành động thực thi tích cực.",
    section2Title: "The compliance tension that has no clean answer yet",
    section2TitleVi: "Mâu thuẫn tuân thủ chưa có câu trả lời rõ ràng",
    risksAndGaps:
      "The most practically significant issue for foreign technology companies is not localization alone — it is the interaction between the Cybersecurity Law's localization requirements and Decree 13's cross-border transfer framework. The Cybersecurity Law requires that certain data about Vietnamese users (financial, health, location) be stored on locally-based servers. Decree 13 imposes risk assessment and Ministry of Public Security approval requirements on cross-border transfers of personal data. The result: organizations may simultaneously be required to store data locally and to document transfers that should not technically be occurring under the localization framework. These two regimes do not align, and there is no implementing guidance that resolves the tension.\n\nThe 24-hour content removal window presents a separate operational challenge. Enforcement has moved from theoretical to actual: non-compliance has resulted in service blocking for several platforms. For organizations without Vietnam-based moderation capacity, this is an operationally demanding requirement with meaningful enforcement consequences.\n\nSmaller organizations face a particular difficulty with incident reporting: the 2025 circulars require detailed technical information that may not be compilable within the timeframes specified, especially without a dedicated security operations function.",
    risksAndGapsVi:
      "Vấn đề quan trọng nhất trong thực tế đối với các công ty công nghệ nước ngoài không chỉ là lưu trữ nội địa — mà là sự tương tác giữa yêu cầu lưu trữ nội địa của Luật An ninh mạng và khung chuyển dữ liệu xuyên biên giới của Nghị Định 13. Hai chế độ này không nhất quán và không có hướng dẫn triển khai giải quyết mâu thuẫn. Cửa sổ gỡ bỏ nội dung 24 giờ đặt ra thách thức vận hành riêng biệt — việc không tuân thủ đã dẫn đến chặn dịch vụ đối với một số nền tảng. Các tổ chức nhỏ hơn gặp khó khăn đặc biệt với báo cáo sự cố vì các thông tư 2025 yêu cầu thông tin kỹ thuật chi tiết.",
    section3Title: "The obligations that carry the highest enforcement risk",
    section3TitleVi: "Các nghĩa vụ có rủi ro thực thi cao nhất",
    keyFactors: [
      "Platform size threshold — 10,000+ monthly active users in Vietnam triggers the core obligations. If you are approaching this threshold, compliance planning should begin before you cross it.",
      "Data localization — financial, health, and location data about Vietnamese users must be stored on locally-based servers. Cloud architecture using non-Vietnam-hosted infrastructure for these categories requires review.",
      "Content moderation — unlawful content must be removed or blocked within 24 hours of a written request from the Ministry of Information and Communications. Service blocking is a real enforcement tool.",
      "Incident reporting — report to the Authority of Information Security within prescribed timeframes (severity-dependent). Technical reporting requirements are now specified in the 2025 circulars; your incident response plan must be updated to reflect them.",
      "Local representative — foreign platforms must designate a local representative or establish a local entity as compliance contact. This is a registration obligation, not just a contractual arrangement.",
      "Localization / Decree 13 interaction — if you are subject to both regimes, your data architecture and transfer documentation need to be reviewed together, not in isolation.",
    ],
    keyFactorsVi: [
      "Ngưỡng quy mô nền tảng — hơn 10.000 người dùng hoạt động hàng tháng tại Việt Nam kích hoạt các nghĩa vụ cốt lõi. Nếu bạn đang tiếp cận ngưỡng này, việc lập kế hoạch tuân thủ nên bắt đầu trước khi vượt qua.",
      "Lưu trữ dữ liệu nội địa — dữ liệu tài chính, sức khỏe và vị trí của người dùng Việt Nam phải được lưu trữ trên máy chủ trong nước. Kiến trúc đám mây sử dụng cơ sở hạ tầng không được lưu trữ tại Việt Nam cho các danh mục này cần xem xét lại.",
      "Kiểm duyệt nội dung — nội dung vi phạm pháp luật phải được gỡ bỏ hoặc chặn trong vòng 24 giờ theo yêu cầu bằng văn bản của Bộ Thông tin và Truyền thông.",
      "Báo cáo sự cố — báo cáo cho Cục An toàn thông tin trong thời hạn quy định (tùy theo mức độ nghiêm trọng). Kế hoạch ứng phó sự cố của bạn phải được cập nhật theo thông tư 2025.",
      "Đại diện tại địa phương — các nền tảng nước ngoài phải chỉ định đại diện tại địa phương hoặc thành lập pháp nhân tại địa phương làm đầu mối tuân thủ.",
      "Tương tác lưu trữ nội địa / Nghị Định 13 — nếu bạn chịu sự điều chỉnh của cả hai chế độ, kiến trúc dữ liệu và tài liệu chuyển giao của bạn cần được xem xét cùng nhau, không phải riêng lẻ.",
    ],
    relatedPosts: [
      "decree-13-2023-personal-data-protection",
      "labor-code-2019-amendments-2024",
    ],
  },
];
