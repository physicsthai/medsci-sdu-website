import PageHeader from "@/components/PageHeader";
import { ExternalLink, Award, BookOpen, Users } from "lucide-react";

const publications = [
  {
    year: "2567",
    authors: "นามสกุล A, นามสกุล B, นามสกุล C.",
    title: "Title of Research Article in Medical Science (TODO: Replace with actual publication)",
    journal: "Journal of Medical Science Thailand",
    volume: "45(2): 123-134",
    type: "วารสารวิชาการ",
  },
  {
    year: "2567",
    authors: "นามสกุล D, นามสกุล E.",
    title: "Another Research Title Here (TODO: Replace with actual publication)",
    journal: "Asian Journal of Health Sciences",
    volume: "12(1): 45-58",
    type: "วารสารวิชาการ",
  },
  {
    year: "2566",
    authors: "นามสกุล A, นามสกุล F, นามสกุล G.",
    title: "Clinical Laboratory Research in Thailand (TODO: Replace with actual publication)",
    journal: "Thai Journal of Clinical Pathology",
    volume: "38(3): 201-215",
    type: "วารสารวิชาการ",
  },
  {
    year: "2566",
    authors: "นามสกุล B, นามสกุล H.",
    title: "Immunology Study of Thai Population (TODO: Replace with actual publication)",
    journal: "Dusit Academic Journal",
    volume: "10(2): 78-89",
    type: "วารสารวิชาการ",
  },
];

const researchAreas = [
  {
    icon: "🔬",
    title: "ชีวเคมีและชีววิทยาโมเลกุล",
    titleEn: "Biochemistry & Molecular Biology",
    desc: "การวิจัยด้านชีวเคมีพื้นฐานและการประยุกต์ใช้ทางการแพทย์",
  },
  {
    icon: "🦠",
    title: "จุลชีววิทยาทางการแพทย์",
    titleEn: "Medical Microbiology",
    desc: "การศึกษาเชื้อโรคและกลไกการติดเชื้อในมนุษย์",
  },
  {
    icon: "🩸",
    title: "โลหิตวิทยา",
    titleEn: "Hematology",
    desc: "การวิจัยด้านโรคเลือดและการตรวจวินิจฉัยทางห้องปฏิบัติการ",
  },
  {
    icon: "🧬",
    title: "วิทยาภูมิคุ้มกัน",
    titleEn: "Immunology",
    desc: "การศึกษาระบบภูมิคุ้มกันและโรคภูมิต้านตนเอง",
  },
];

export default function ResearchPage() {
  return (
    <>
      <PageHeader
        title="งานวิจัย"
        titleEn="Research & Publications"
        subtitle="ผลงานวิจัยและผลงานวิชาการของคณาจารย์และนักศึกษา"
        breadcrumbs={[{ label: "หน้าหลัก", href: "/" }, { label: "งานวิจัย" }]}
      />

      <div className="container mx-auto px-4 py-12 max-w-5xl">
        {/* Research Areas */}
        <section className="mb-14">
          <h2 className="text-2xl font-bold text-primary mb-6">กลุ่มวิจัย</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {researchAreas.map((area) => (
              <div key={area.title} className="bg-white rounded-xl border border-border p-6 card-hover">
                <div className="text-3xl mb-3">{area.icon}</div>
                <h3 className="font-bold text-foreground">{area.title}</h3>
                <p className="text-xs text-muted-foreground mb-2">{area.titleEn}</p>
                <p className="text-sm text-muted-foreground leading-relaxed">{area.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Stats */}
        <section className="bg-primary text-white rounded-2xl p-8 mb-14">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            {[
              { value: "50+", label: "ผลงานวิจัยที่ตีพิมพ์", sub: "Publications" },
              { value: "5+", label: "ทุนวิจัยภายนอก", sub: "External Grants" },
              { value: "10+", label: "ความร่วมมือต่างประเทศ", sub: "International Collaborations" },
              { value: "20+", label: "นักศึกษาปริญญาโท-เอก", sub: "Graduate Students" },
            ].map((s) => (
              <div key={s.label}>
                <div className="text-3xl font-bold text-secondary mb-1">{s.value}</div>
                <div className="font-medium text-sm">{s.label}</div>
                <div className="text-white/50 text-xs">{s.sub}</div>
              </div>
            ))}
          </div>
        </section>

        {/* Publications */}
        <section className="mb-14">
          <div className="flex items-center gap-3 mb-6">
            <BookOpen className="w-6 h-6 text-primary" />
            <h2 className="text-2xl font-bold text-primary">ผลงานตีพิมพ์</h2>
          </div>

          <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 mb-6 text-sm text-amber-700">
            <strong>TODO:</strong> กรุณาแทนที่ด้วยผลงานตีพิมพ์จริงของคณาจารย์ในรูปแบบ APA Citation
          </div>

          <div className="space-y-4">
            {publications.map((pub, i) => (
              <div key={i} className="bg-white rounded-xl border border-border p-6">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <span className="text-xs bg-primary/10 text-primary px-2.5 py-1 rounded-full font-medium">
                        {pub.type}
                      </span>
                      <span className="text-xs text-muted-foreground">{pub.year}</span>
                    </div>
                    <h3 className="font-semibold text-foreground mb-1 leading-snug">{pub.title}</h3>
                    <p className="text-xs text-muted-foreground mb-2">{pub.authors}</p>
                    <p className="text-sm text-muted-foreground">
                      <span className="font-medium text-foreground/70">{pub.journal}</span>
                      <span className="mx-1">·</span>
                      {pub.volume}
                    </p>
                  </div>
                  <button className="flex-shrink-0 text-primary hover:text-primary/70 transition-colors">
                    <ExternalLink className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Grants */}
        <section className="mb-14">
          <div className="flex items-center gap-3 mb-6">
            <Award className="w-6 h-6 text-primary" />
            <h2 className="text-2xl font-bold text-primary">ทุนวิจัย</h2>
          </div>
          <div className="bg-white border border-border rounded-xl p-6">
            <p className="text-muted-foreground text-sm leading-relaxed">
              TODO: เพิ่มรายละเอียดทุนวิจัยที่ได้รับจากแหล่งทุนต่าง ๆ ได้แก่ สำนักงานการวิจัยแห่งชาติ (วช.),
              สำนักงานกองทุนสนับสนุนการวิจัย (สกว.), และแหล่งทุนภายนอกอื่น ๆ
            </p>
          </div>
        </section>

        {/* Collaboration */}
        <section>
          <div className="flex items-center gap-3 mb-6">
            <Users className="w-6 h-6 text-primary" />
            <h2 className="text-2xl font-bold text-primary">ความร่วมมือทางวิชาการ</h2>
          </div>
          <div className="bg-white border border-border rounded-xl p-6">
            <p className="text-muted-foreground text-sm leading-relaxed">
              TODO: เพิ่มรายชื่อสถาบันที่มีความร่วมมือทางวิชาการ ทั้งในประเทศและต่างประเทศ
            </p>
          </div>
        </section>
      </div>
    </>
  );
}
