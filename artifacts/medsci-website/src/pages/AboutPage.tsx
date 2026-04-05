import PageHeader from "@/components/PageHeader";
import { CheckCircle2, Target, Eye, Heart } from "lucide-react";

export default function AboutPage() {
  return (
    <>
      <PageHeader
        title="เกี่ยวกับหลักสูตร"
        titleEn="About the Program"
        subtitle="สาขาวิชาวิทยาศาสตร์การแพทย์ มหาวิทยาลัยสวนดุสิต"
        breadcrumbs={[{ label: "หน้าหลัก", href: "/" }, { label: "เกี่ยวกับหลักสูตร" }]}
      />

      <div className="container mx-auto px-4 py-12 max-w-5xl">
        {/* Overview */}
        <section className="mb-14">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-start">
            <div>
              <h2 className="text-2xl font-bold text-primary mb-4">ประวัติและความเป็นมา</h2>
              <div className="prose prose-sm max-w-none text-muted-foreground leading-relaxed space-y-4">
                <p>
                  สาขาวิชาวิทยาศาสตร์การแพทย์ (Medical Science) มหาวิทยาลัยสวนดุสิต
                  ก่อตั้งขึ้นเพื่อผลิตบัณฑิตที่มีความรู้ความสามารถด้านวิทยาศาสตร์สุขภาพ
                  มีทักษะการปฏิบัติงานในห้องปฏิบัติการทางการแพทย์ และสามารถบูรณาการความรู้
                  เพื่อประยุกต์ใช้ในการดูแลสุขภาพของประชาชน
                </p>
                <p>
                  หลักสูตรได้รับการออกแบบให้ครอบคลุมทั้งภาคทฤษฎีและภาคปฏิบัติ
                  โดยเน้นการฝึกปฏิบัติจริงในห้องปฏิบัติการที่ทันสมัย
                  และมีความร่วมมือกับสถานพยาบาลชั้นนำทั่วประเทศ
                </p>
                <p>
                  <strong>TODO:</strong> กรุณาเพิ่มเนื้อหาประวัติหลักสูตรจากเว็บไซต์เดิม
                </p>
              </div>
            </div>
            <div className="bg-accent rounded-2xl p-6">
              <h3 className="font-semibold text-primary mb-4">ข้อมูลหลักสูตร</h3>
              <dl className="space-y-3 text-sm">
                {[
                  { label: "ชื่อหลักสูตร (ภาษาไทย)", value: "วิทยาศาสตรบัณฑิต สาขาวิชาวิทยาศาสตร์การแพทย์" },
                  { label: "ชื่อหลักสูตร (ภาษาอังกฤษ)", value: "Bachelor of Science in Medical Science" },
                  { label: "ชื่อปริญญา (ภาษาไทย)", value: "วิทยาศาสตรบัณฑิต (วิทยาศาสตร์การแพทย์)" },
                  { label: "อักษรย่อ", value: "วท.บ. (วิทยาศาสตร์การแพทย์)" },
                  { label: "ระยะเวลาศึกษา", value: "4 ปี" },
                  { label: "จำนวนหน่วยกิตรวม", value: "130 หน่วยกิต" },
                  { label: "ภาษาที่ใช้สอน", value: "ภาษาไทย" },
                ].map((item) => (
                  <div key={item.label} className="flex flex-col gap-0.5">
                    <dt className="text-muted-foreground text-xs">{item.label}</dt>
                    <dd className="font-medium text-foreground">{item.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </section>

        {/* Philosophy / Vision / Mission */}
        <section className="mb-14">
          <h2 className="text-2xl font-bold text-primary mb-8 text-center">ปรัชญา วิสัยทัศน์ และพันธกิจ</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                icon: Heart,
                label: "ปรัชญา",
                labelEn: "Philosophy",
                text: "ผลิตบัณฑิตที่มีความรู้ มีคุณธรรม และมีจิตสาธารณะในการให้บริการสุขภาพแก่สังคม",
              },
              {
                icon: Eye,
                label: "วิสัยทัศน์",
                labelEn: "Vision",
                text: "เป็นสถาบันชั้นนำด้านการผลิตบัณฑิตสาขาวิทยาศาสตร์การแพทย์ที่มีคุณภาพในระดับสากล",
              },
              {
                icon: Target,
                label: "พันธกิจ",
                labelEn: "Mission",
                text: "จัดการศึกษาที่มีคุณภาพ วิจัยเพื่อพัฒนาองค์ความรู้ และให้บริการวิชาการแก่สังคม",
              },
            ].map((item) => (
              <div key={item.label} className="bg-white rounded-xl border border-border p-6 text-center">
                <div className="w-12 h-12 bg-primary rounded-lg flex items-center justify-center mx-auto mb-4">
                  <item.icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="font-bold text-primary text-lg">{item.label}</h3>
                <p className="text-xs text-muted-foreground mb-3">{item.labelEn}</p>
                <p className="text-sm text-foreground leading-relaxed">{item.text}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Graduate Outcomes */}
        <section className="mb-14">
          <h2 className="text-2xl font-bold text-primary mb-6">ผลการเรียนรู้ที่คาดหวัง</h2>
          <p className="text-muted-foreground text-sm mb-6">Student Learning Outcomes</p>
          <div className="space-y-3">
            {[
              "มีความรู้พื้นฐานทางวิทยาศาสตร์การแพทย์และสามารถประยุกต์ใช้ในการปฏิบัติงาน",
              "มีทักษะการปฏิบัติงานในห้องปฏิบัติการทางการแพทย์อย่างถูกต้องและปลอดภัย",
              "สามารถวิเคราะห์ ตีความ และรายงานผลการตรวจทางห้องปฏิบัติการได้",
              "มีคุณธรรมจริยธรรมและจรรยาบรรณวิชาชีพ",
              "มีทักษะการสื่อสาร การทำงานเป็นทีม และการเรียนรู้ตลอดชีวิต",
              "สามารถใช้เทคโนโลยีสารสนเทศในการทำงานและการวิจัยได้อย่างมีประสิทธิภาพ",
            ].map((outcome, i) => (
              <div key={i} className="flex items-start gap-3 p-4 bg-white rounded-lg border border-border">
                <CheckCircle2 className="w-5 h-5 text-emerald-500 mt-0.5 flex-shrink-0" />
                <span className="text-sm text-foreground leading-relaxed">{outcome}</span>
              </div>
            ))}
          </div>
        </section>

        {/* Accreditation */}
        <section className="bg-muted/40 rounded-2xl p-8">
          <h2 className="text-xl font-bold text-primary mb-4">การรับรองหลักสูตร</h2>
          <p className="text-sm text-muted-foreground leading-relaxed mb-4">
            หลักสูตรได้รับการรับรองจากสำนักงานคณะกรรมการการอุดมศึกษา (สกอ.)
            และหน่วยงานวิชาชีพที่เกี่ยวข้อง
          </p>
          <p className="text-xs text-muted-foreground italic">
            TODO: เพิ่มรายละเอียดการรับรองหลักสูตรและสภาวิชาชีพที่เกี่ยวข้อง
          </p>
        </section>
      </div>
    </>
  );
}
