import PageHeader from "@/components/PageHeader";
import { Mail, BookOpen } from "lucide-react";

const faculty = [
  {
    name: "รศ.ดร. ชื่อ นามสกุล",
    nameEn: "Assoc.Prof.Dr. Name Surname",
    position: "หัวหน้าสาขาวิชา",
    positionEn: "Program Chair",
    expertise: "ชีวเคมีทางการแพทย์, วิทยาภูมิคุ้มกัน",
    education: "Ph.D. (Biochemistry) Mahidol University",
    email: "TODO@dusit.ac.th",
  },
  {
    name: "ผศ.ดร. ชื่อ นามสกุล",
    nameEn: "Asst.Prof.Dr. Name Surname",
    position: "อาจารย์ประจำ",
    positionEn: "Faculty Member",
    expertise: "จุลชีววิทยาทางการแพทย์, การควบคุมการติดเชื้อ",
    education: "Ph.D. (Microbiology) Chulalongkorn University",
    email: "TODO@dusit.ac.th",
  },
  {
    name: "ผศ.ดร. ชื่อ นามสกุล",
    nameEn: "Asst.Prof.Dr. Name Surname",
    position: "อาจารย์ประจำ",
    positionEn: "Faculty Member",
    expertise: "โลหิตวิทยา, เวชศาสตร์ห้องปฏิบัติการ",
    education: "Ph.D. (Hematology) Khon Kaen University",
    email: "TODO@dusit.ac.th",
  },
  {
    name: "อ.ดร. ชื่อ นามสกุล",
    nameEn: "Dr. Name Surname",
    position: "อาจารย์ประจำ",
    positionEn: "Faculty Member",
    expertise: "เคมีคลินิก, ชีวสถิติ",
    education: "Ph.D. (Clinical Chemistry) Chiang Mai University",
    email: "TODO@dusit.ac.th",
  },
  {
    name: "อ.ดร. ชื่อ นามสกุล",
    nameEn: "Dr. Name Surname",
    position: "อาจารย์ประจำ",
    positionEn: "Faculty Member",
    expertise: "ปรสิตวิทยา, สาธารณสุขศาสตร์",
    education: "Ph.D. (Parasitology) Mahidol University",
    email: "TODO@dusit.ac.th",
  },
  {
    name: "อ. ชื่อ นามสกุล",
    nameEn: "Name Surname",
    position: "อาจารย์ประจำ",
    positionEn: "Faculty Member",
    expertise: "พยาธิวิทยาคลินิก, การธนาคารเลือด",
    education: "วท.ม. (วิทยาศาสตร์การแพทย์คลินิก) Mahidol University",
    email: "TODO@dusit.ac.th",
  },
];

export default function FacultyPage() {
  return (
    <>
      <PageHeader
        title="บุคลากร"
        titleEn="Academic Staff & Faculty"
        subtitle="คณาจารย์และบุคลากรสาขาวิชาวิทยาศาสตร์การแพทย์"
        breadcrumbs={[{ label: "หน้าหลัก", href: "/" }, { label: "บุคลากร" }]}
      />

      <div className="container mx-auto px-4 py-12 max-w-5xl">
        <div className="bg-amber-50 border border-amber-200 rounded-xl p-5 mb-8 text-sm text-amber-700">
          <strong>หมายเหตุ:</strong> ข้อมูลบุคลากรเป็นตัวอย่าง กรุณาอัพเดตด้วยชื่อ-นามสกุลจริง รูปถ่าย และข้อมูลความเชี่ยวชาญจากฐานข้อมูลบุคลากร
          <span className="italic block mt-1">TODO: Import actual faculty data and photos</span>
        </div>

        {/* Faculty grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {faculty.map((person, i) => (
            <div key={i} className="bg-white rounded-xl border border-border overflow-hidden card-hover">
              {/* Photo placeholder */}
              <div className="h-48 bg-gradient-to-br from-primary/10 to-accent flex items-center justify-center">
                <div className="w-24 h-24 bg-primary/20 rounded-full flex items-center justify-center">
                  <span className="text-primary text-3xl font-bold">
                    {person.name.charAt(person.name.lastIndexOf(" ") + 1) || "?"}
                  </span>
                </div>
              </div>

              <div className="p-5">
                <h3 className="font-bold text-foreground text-base leading-tight">{person.name}</h3>
                <p className="text-xs text-muted-foreground mt-0.5 mb-3">{person.nameEn}</p>

                <div className="inline-block bg-primary/10 text-primary text-xs px-2.5 py-1 rounded-full font-medium mb-3">
                  {person.position}
                </div>

                <div className="space-y-2 text-xs">
                  <div className="flex items-start gap-2 text-muted-foreground">
                    <BookOpen className="w-3.5 h-3.5 mt-0.5 flex-shrink-0" />
                    <span className="leading-relaxed">{person.expertise}</span>
                  </div>
                  <div className="text-muted-foreground leading-relaxed">
                    <span className="font-medium">การศึกษา: </span>{person.education}
                  </div>
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <Mail className="w-3.5 h-3.5 flex-shrink-0" />
                    <a href={`mailto:${person.email}`} className="hover:text-primary transition-colors">
                      {person.email}
                    </a>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Support staff */}
        <section className="mt-12">
          <h2 className="text-2xl font-bold text-primary mb-6">เจ้าหน้าที่และบุคลากรสนับสนุน</h2>
          <div className="bg-white border border-border rounded-xl divide-y divide-border/50">
            {[
              { name: "ชื่อ นามสกุล", position: "เจ้าหน้าที่บริหารงานทั่วไป", email: "TODO@dusit.ac.th" },
              { name: "ชื่อ นามสกุล", position: "นักวิทยาศาสตร์", email: "TODO@dusit.ac.th" },
              { name: "ชื่อ นามสกุล", position: "นักวิทยาศาสตร์", email: "TODO@dusit.ac.th" },
            ].map((staff, i) => (
              <div key={i} className="flex items-center justify-between px-6 py-4">
                <div>
                  <div className="font-medium text-sm text-foreground">{staff.name}</div>
                  <div className="text-xs text-muted-foreground mt-0.5">{staff.position}</div>
                </div>
                <a href={`mailto:${staff.email}`} className="text-xs text-primary hover:underline flex items-center gap-1">
                  <Mail className="w-3 h-3" />
                  {staff.email}
                </a>
              </div>
            ))}
          </div>
          <p className="text-xs text-muted-foreground italic mt-2">
            TODO: อัพเดตรายชื่อเจ้าหน้าที่จากฐานข้อมูลบุคลากรจริง
          </p>
        </section>
      </div>
    </>
  );
}
