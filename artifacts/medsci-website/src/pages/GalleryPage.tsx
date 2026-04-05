import PageHeader from "@/components/PageHeader";
import { Image } from "lucide-react";

const albums = [
  {
    title: "พิธีรับปริญญา ประจำปี 2566",
    titleEn: "Graduation Ceremony 2023",
    date: "ธันวาคม 2566",
    count: 48,
    category: "กิจกรรม",
  },
  {
    title: "ปฐมนิเทศนักศึกษาใหม่ 2567",
    titleEn: "Freshmen Orientation 2024",
    date: "สิงหาคม 2567",
    count: 32,
    category: "กิจกรรม",
  },
  {
    title: "Open House 2567",
    titleEn: "Open House 2024",
    date: "กุมภาพันธ์ 2567",
    count: 24,
    category: "กิจกรรม",
  },
  {
    title: "การประชุมวิชาการระดับชาติ",
    titleEn: "National Academic Conference",
    date: "มีนาคม 2567",
    count: 56,
    category: "วิชาการ",
  },
  {
    title: "กิจกรรมบริการวิชาการชุมชน",
    titleEn: "Community Service Activities",
    date: "มกราคม 2567",
    count: 28,
    category: "บริการวิชาการ",
  },
  {
    title: "ห้องปฏิบัติการและสิ่งอำนวยความสะดวก",
    titleEn: "Laboratories & Facilities",
    date: "2567",
    count: 16,
    category: "สิ่งอำนวยความสะดวก",
  },
];

const categoryColors: Record<string, string> = {
  "กิจกรรม": "bg-blue-100 text-blue-700",
  "วิชาการ": "bg-purple-100 text-purple-700",
  "บริการวิชาการ": "bg-emerald-100 text-emerald-700",
  "สิ่งอำนวยความสะดวก": "bg-amber-100 text-amber-700",
};

const bgColors = [
  "from-blue-100 to-blue-50",
  "from-emerald-100 to-emerald-50",
  "from-purple-100 to-purple-50",
  "from-amber-100 to-amber-50",
  "from-rose-100 to-rose-50",
  "from-teal-100 to-teal-50",
];

export default function GalleryPage() {
  return (
    <>
      <PageHeader
        title="ภาพกิจกรรม"
        titleEn="Gallery & Activities"
        subtitle="ภาพถ่ายและบันทึกกิจกรรมของสาขาวิชาวิทยาศาสตร์การแพทย์"
        breadcrumbs={[{ label: "หน้าหลัก", href: "/" }, { label: "ภาพกิจกรรม" }]}
      />

      <div className="container mx-auto px-4 py-12 max-w-6xl">
        {/* Note */}
        <div className="bg-amber-50 border border-amber-200 rounded-xl p-5 mb-8 text-sm text-amber-700">
          <strong>หมายเหตุ:</strong> อัลบั้มเป็นตัวอย่าง กรุณาอัพเดตด้วยภาพจริงจากกิจกรรมต่าง ๆ
          <span className="italic block mt-1">TODO: Upload actual activity photos to each album</span>
        </div>

        {/* Filter */}
        <div className="flex flex-wrap gap-2 mb-8">
          {["ทั้งหมด", "กิจกรรม", "วิชาการ", "บริการวิชาการ", "สิ่งอำนวยความสะดวก"].map((cat) => (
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

        {/* Albums grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {albums.map((album, i) => (
            <div key={i} className="bg-white rounded-xl border border-border overflow-hidden card-hover cursor-pointer group">
              {/* Album cover */}
              <div className={`h-48 bg-gradient-to-br ${bgColors[i % bgColors.length]} flex flex-col items-center justify-center gap-3 group-hover:opacity-90 transition-opacity`}>
                <Image className="w-12 h-12 text-foreground/30" />
                <div className="text-sm text-foreground/50 font-medium">
                  {album.count} ภาพ
                </div>
              </div>

              <div className="p-5">
                <div className="flex items-center gap-2 mb-2">
                  <span className={`text-xs px-2.5 py-1 rounded-full font-medium ${categoryColors[album.category] || "bg-gray-100 text-gray-700"}`}>
                    {album.category}
                  </span>
                  <span className="text-xs text-muted-foreground">{album.date}</span>
                </div>
                <h3 className="font-bold text-foreground leading-snug">{album.title}</h3>
                <p className="text-xs text-muted-foreground mt-1">{album.titleEn}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
