import PageHeader from "@/components/PageHeader";
import { Calendar, Tag, ChevronRight } from "lucide-react";

const newsItems = [
  {
    id: 1,
    date: "15 มีนาคม 2568",
    category: "ประกาศ",
    title: "เปิดรับสมัครนักศึกษาใหม่ ปีการศึกษา 2568",
    excerpt: "สาขาวิชาวิทยาศาสตร์การแพทย์เปิดรับสมัครนักศึกษาใหม่ประจำปีการศึกษา 2568 ผ่านระบบ TCAS ทั้ง 4 รอบ ตั้งแต่เดือนมกราคม – พฤษภาคม 2568 นักศึกษาที่สนใจสามารถสมัครได้ที่เว็บไซต์ mytcas.com",
  },
  {
    id: 2,
    date: "8 มีนาคม 2568",
    category: "กิจกรรม",
    title: "นักศึกษาได้รับรางวัลการแข่งขันวิชาการระดับชาติ",
    excerpt: "นักศึกษาชั้นปีที่ 3 สาขาวิชาวิทยาศาสตร์การแพทย์คว้ารางวัลชนะเลิศการนำเสนอผลงานวิชาการในการประชุมวิชาการระดับชาติประจำปี ณ มหาวิทยาลัยมหิดล",
  },
  {
    id: 3,
    date: "1 มีนาคม 2568",
    category: "วิชาการ",
    title: "โครงการแลกเปลี่ยนนักศึกษาระหว่างประเทศ ปีการศึกษา 2568",
    excerpt: "เปิดโอกาสให้นักศึกษาชั้นปีที่ 2-3 เข้าร่วมโครงการแลกเปลี่ยนกับมหาวิทยาลัยชั้นนำในประเทศญี่ปุ่น เกาหลี และสิงคโปร์ รับสมัครตั้งแต่บัดนี้ถึง 31 มีนาคม 2568",
  },
  {
    id: 4,
    date: "22 กุมภาพันธ์ 2568",
    category: "วิจัย",
    title: "อาจารย์ได้รับทุนวิจัยจากสำนักงานการวิจัยแห่งชาติ",
    excerpt: "ผู้ช่วยศาสตราจารย์ ดร. ชื่อ นามสกุล ได้รับทุนสนับสนุนการวิจัยด้านชีวเวชศาสตร์จากสำนักงานการวิจัยแห่งชาติ (วช.) มูลค่า 500,000 บาท",
  },
  {
    id: 5,
    date: "15 กุมภาพันธ์ 2568",
    category: "กิจกรรม",
    title: "กิจกรรม Open House ประจำปี 2568",
    excerpt: "สาขาวิชาวิทยาศาสตร์การแพทย์จะจัดกิจกรรม Open House เพื่อแนะนำหลักสูตรสำหรับนักเรียนมัธยมปลายที่สนใจ ในวันเสาร์ที่ 22 กุมภาพันธ์ 2568",
  },
  {
    id: 6,
    date: "5 กุมภาพันธ์ 2568",
    category: "ประกาศ",
    title: "ประกาศรายชื่อผู้ผ่านการคัดเลือก TCAS รอบ 1",
    excerpt: "ประกาศรายชื่อผู้ผ่านการคัดเลือกเข้าศึกษาสาขาวิชาวิทยาศาสตร์การแพทย์ ในระบบ TCAS รอบที่ 1 (Portfolio) ประจำปีการศึกษา 2568",
  },
];

const categoryColors: Record<string, string> = {
  "ประกาศ": "bg-blue-100 text-blue-700",
  "กิจกรรม": "bg-emerald-100 text-emerald-700",
  "วิชาการ": "bg-purple-100 text-purple-700",
  "วิจัย": "bg-amber-100 text-amber-700",
};

export default function NewsPage() {
  return (
    <>
      <PageHeader
        title="ข่าวสารและประกาศ"
        titleEn="News & Announcements"
        subtitle="ข่าวสาร กิจกรรม และประกาศจากสาขาวิชาวิทยาศาสตร์การแพทย์"
        breadcrumbs={[{ label: "หน้าหลัก", href: "/" }, { label: "ข่าวสาร" }]}
      />

      <div className="container mx-auto px-4 py-12 max-w-5xl">
        {/* Filter tags */}
        <div className="flex flex-wrap gap-2 mb-8">
          {["ทั้งหมด", "ประกาศ", "กิจกรรม", "วิชาการ", "วิจัย"].map((cat) => (
            <button
              key={cat}
              className={`px-4 py-1.5 rounded-full text-sm font-medium border transition-colors ${
                cat === "ทั้งหมด"
                  ? "bg-primary text-white border-primary"
                  : "bg-white text-foreground/70 border-border hover:border-primary hover:text-primary"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* News list */}
        <div className="space-y-4">
          {newsItems.map((item) => (
            <article
              key={item.id}
              className="bg-white rounded-xl border border-border p-6 card-hover cursor-pointer"
            >
              <div className="flex flex-wrap items-center gap-3 mb-3">
                <span className={`text-xs px-2.5 py-1 rounded-full font-medium flex items-center gap-1 ${categoryColors[item.category] || "bg-gray-100 text-gray-700"}`}>
                  <Tag className="w-3 h-3" />
                  {item.category}
                </span>
                <span className="text-xs text-muted-foreground flex items-center gap-1">
                  <Calendar className="w-3 h-3" />
                  {item.date}
                </span>
              </div>
              <h2 className="font-bold text-lg text-foreground mb-2 leading-snug">{item.title}</h2>
              <p className="text-sm text-muted-foreground leading-relaxed line-clamp-3">{item.excerpt}</p>
              <button className="inline-flex items-center gap-1 text-sm text-primary font-medium mt-4 hover:gap-2 transition-all">
                อ่านเพิ่มเติม <ChevronRight className="w-4 h-4" />
              </button>
            </article>
          ))}
        </div>

        {/* Pagination */}
        <div className="flex justify-center items-center gap-2 mt-10">
          {[1, 2, 3].map((page) => (
            <button
              key={page}
              className={`w-9 h-9 rounded-lg text-sm font-medium transition-colors ${
                page === 1
                  ? "bg-primary text-white"
                  : "bg-white border border-border text-foreground/70 hover:border-primary hover:text-primary"
              }`}
            >
              {page}
            </button>
          ))}
        </div>
      </div>
    </>
  );
}
