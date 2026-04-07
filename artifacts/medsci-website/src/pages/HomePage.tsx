import { useState, useRef } from "react";
import { ChevronLeft, ChevronRight, Clock, User, Facebook, Mail, Globe } from "lucide-react";
import { useScrollReveal } from "@/hooks/useScrollReveal";

import chairmanImg from "@assets/chairman_yutthana.jpg";
import tcasBannerImg from "@assets/tcas_banner.jpg";
import sduCampusImg from "@assets/sdu_campus.jpg";
import sduStudentsImg from "@assets/sdu_students.jpg";

import imgWhiteCoat from "@assets/img_white_coat.jpg";
import imgLabMicroscope from "@assets/img_lab_microscope.jpg";
import imgMolecularResearch from "@assets/img_molecular_research.jpg";
import imgAiMedical from "@assets/img_ai_medical.jpg";
import imgHospital from "@assets/img_hospital.jpg";
import imgStudentPresentation from "@assets/img_student_presentation.jpg";
import imgCommunityHealth from "@assets/img_community_health.jpg";
import imgStudyExam from "@assets/img_study_exam.jpg";
import imgSports from "@assets/img_sports.jpg";
import imgHerbalResearch from "@assets/img_herbal_research.jpg";
import imgLabSafety from "@assets/img_lab_safety.jpg";
import imgScienceCamp from "@assets/img_science_camp.jpg";
import imgMedicalCareer from "@assets/img_medical_career.jpg";
import imgGraduation from "@assets/img_graduation.jpg";
import imgAssessment from "@assets/img_assessment.jpg";
import imgPcrLab from "@assets/img_pcr_lab.jpg";
import imgLabTour from "@assets/img_lab_tour.jpg";
import imgResearchGrant from "@assets/img_research_grant.jpg";
import imgSeminar from "@assets/img_seminar.jpg";
import imgOrientation from "@assets/img_orientation.jpg";

const LineSvg = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor"><path d="M12 2C6.48 2 2 5.81 2 10.5c0 4.08 3.42 7.5 8.05 8.28.31.07.74.21.85.49.1.25.06.64.03.89l-.14.84c-.04.25-.2.97.85.53s5.64-3.32 7.7-5.69C21.34 13.63 22 12.13 22 10.5 22 5.81 17.52 2 12 2z"/></svg>
);

function SectionHeader({ title, slider, onPrev, onNext }: { title: string; slider?: boolean; onPrev?: () => void; onNext?: () => void }) {
  return (
    <div className="section-header-bar flex items-end justify-between">
      <span>{title}</span>
      {slider && (
        <div className="flex gap-2 mb-1">
          <button onClick={onPrev} className="w-9 h-9 rounded-full border border-[#ddd] flex items-center justify-center text-[#999] hover:text-[#0d6e6e] hover:border-[#0d6e6e] transition-colors"><ChevronLeft className="w-4 h-4" /></button>
          <button onClick={onNext} className="w-9 h-9 rounded-full border border-[#ddd] flex items-center justify-center text-[#999] hover:text-[#0d6e6e] hover:border-[#0d6e6e] transition-colors"><ChevronRight className="w-4 h-4" /></button>
        </div>
      )}
    </div>
  );
}

function RevealSection({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  const { ref, isVisible } = useScrollReveal();
  return (
    <section ref={ref} className={`transition-all duration-600 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-5"} ${className}`}>
      {children}
    </section>
  );
}

const tickerNews = [
  "เปิดรับสมัครนักศึกษาใหม่ ปีการศึกษา 2569",
  "พิธีรับเสื้อกาวน์นักศึกษาวิทยาศาสตร์การแพทย์ รุ่นที่ 5",
  "ผลงานวิจัยนักศึกษาได้รับรางวัลระดับชาติ",
  "กิจกรรม Open House เยี่ยมชมห้องปฏิบัติการ",
  "อาจารย์หลักสูตร MedSci ได้รับทุนวิจัยจาก วช.",
];

const heroItems = [
  { title: "พิธีรับเสื้อกาวน์นักศึกษาวิทยาศาสตร์การแพทย์ รุ่นที่ 5 ประจำปีการศึกษา 2568", badge: "กิจกรรม", badgeClass: "badge-activity", img: imgWhiteCoat, date: "15 มี.ค. 2569" },
  { title: "เปิดรับสมัครนักศึกษาใหม่ หลักสูตร วท.บ. วิทยาศาสตร์การแพทย์ TCAS 2569", badge: "ประกาศ", badgeClass: "badge-announce", img: tcasBannerImg, date: "1 เม.ย. 2569" },
  { title: "ผลงานวิจัย Molecular Docking ของนักศึกษา MedSci คว้ารางวัลระดับชาติ", badge: "วิจัย", badgeClass: "badge-research", img: imgMolecularResearch, date: "25 ก.พ. 2569" },
];

const newsGridItems = [
  { title: "กิจกรรม Open House เยี่ยมชมห้องปฏิบัติการวิทยาศาสตร์การแพทย์", badge: "กิจกรรม", badgeClass: "badge-activity", img: imgLabTour, author: "ฝ่ายประชาสัมพันธ์", date: "5 เม.ย. 2569" },
  { title: "อาจารย์หลักสูตรได้รับทุนวิจัยจากสำนักงานการวิจัยแห่งชาติ (วช.)", badge: "วิจัย", badgeClass: "badge-research", img: imgResearchGrant, author: "งานวิจัย", date: "2 เม.ย. 2569" },
  { title: "นักศึกษา MedSci คว้ารางวัลนำเสนอผลงานในการประชุมวิชาการ", badge: "นักศึกษา", badgeClass: "badge-student", img: imgStudentPresentation, author: "ฝ่ายกิจการ", date: "28 มี.ค. 2569" },
  { title: "ประกาศตารางสอบกลางภาคเรียนที่ 2/2568", badge: "ประกาศ", badgeClass: "badge-announce", img: imgStudyExam, author: "ฝ่ายวิชาการ", date: "20 มี.ค. 2569" },
];

const featuredMain = {
  title: "หลักสูตร วท.บ. วิทยาศาสตร์การแพทย์ — บูรณาการ AI กับวิทยาศาสตร์สุขภาพ",
  badge: "บทความ", badgeClass: "badge-article",
  img: imgAiMedical,
  author: "ผศ.ดร.ยุทธนา พิมพ์ทองงาม", date: "10 เม.ย. 2569",
};
const featuredSide = [
  { title: "แนะนำเส้นทางอาชีพสำหรับบัณฑิต MedSci", badge: "บทความ", badgeClass: "badge-article", img: imgMedicalCareer, date: "8 เม.ย. 2569" },
  { title: "ทุนการศึกษาสำหรับนักศึกษาวิทยาศาสตร์การแพทย์", badge: "ประกาศ", badgeClass: "badge-announce", img: imgGraduation, date: "5 เม.ย. 2569" },
  { title: "เทคนิคการเตรียมตัวสอบใบประกอบวิชาชีพ", badge: "การเรียน", badgeClass: "badge-education", img: imgStudyExam, date: "1 เม.ย. 2569" },
];

const activityPosts = [
  { title: "กิจกรรมจิตอาสาตรวจสุขภาพชุมชน บางพลัด", badge: "กิจกรรม", badgeClass: "badge-activity", img: imgCommunityHealth, date: "7 เม.ย. 2569" },
  { title: "ศึกษาดูงานโรงพยาบาลศิริราช ภาควิชาพยาธิวิทยา", badge: "กิจกรรม", badgeClass: "badge-activity", img: imgHospital, date: "3 เม.ย. 2569" },
  { title: "การแข่งขันตอบปัญหาวิชาการ Science Quiz", badge: "นักศึกษา", badgeClass: "badge-student", img: imgOrientation, date: "28 มี.ค. 2569" },
  { title: "สัมมนาเชิงปฏิบัติการ Lab Safety Training", badge: "การเรียน", badgeClass: "badge-education", img: imgLabSafety, date: "22 มี.ค. 2569" },
  { title: "ค่ายวิทยาศาสตร์การแพทย์ สำหรับนักเรียน ม.ปลาย", badge: "กิจกรรม", badgeClass: "badge-activity", img: imgScienceCamp, date: "15 มี.ค. 2569" },
  { title: "กีฬาสีนักศึกษาวิทยาศาสตร์และเทคโนโลยี", badge: "นักศึกษา", badgeClass: "badge-student", img: imgSports, date: "10 มี.ค. 2569" },
];

const researchPosts = [
  { title: "การศึกษาฤทธิ์ต้านอนุมูลอิสระของสมุนไพรไทย", badge: "วิจัย", badgeClass: "badge-research", img: imgHerbalResearch, author: "ดร.ปิยวรรณ", date: "6 เม.ย. 2569" },
  { title: "พัฒนาชุดตรวจวินิจฉัยโรคเบื้องต้นด้วย AI", badge: "วิจัย", badgeClass: "badge-research", img: imgAiMedical, author: "ผศ.ดร.ยุทธนา", date: "1 เม.ย. 2569" },
  { title: "Molecular Docking เพื่อค้นหายาต้านมะเร็งตัวใหม่", badge: "วิจัย", badgeClass: "badge-research", img: imgMolecularResearch, author: "ดร.เทวัญ", date: "25 มี.ค. 2569" },
];

const latestArticles = [
  { title: "การประยุกต์ใช้ปัญญาประดิษฐ์ในห้องปฏิบัติการทางการแพทย์", badges: ["บทความ", "วิจัย"], badgeClasses: ["badge-article", "badge-research"], img: imgAiMedical, author: "ผศ.ดร.ยุทธนา พิมพ์ทองงาม", date: "9 เม.ย. 2569", excerpt: "ปัจจุบันเทคโนโลยี AI ถูกนำมาประยุกต์ใช้ในงานวิทยาศาสตร์การแพทย์มากขึ้น ตั้งแต่การวิเคราะห์ผลตรวจเลือด..." },
  { title: "เส้นทางอาชีพสำหรับบัณฑิตวิทยาศาสตร์การแพทย์ในยุคดิจิทัล", badges: ["บทความ"], badgeClasses: ["badge-article"], img: imgMedicalCareer, author: "ดร.ปิยวรรณ สุวรรณ", date: "5 เม.ย. 2569", excerpt: "บัณฑิตสาขาวิทยาศาสตร์การแพทย์สามารถทำงานได้หลากหลายสาขา ทั้งในภาครัฐและเอกชน..." },
  { title: "ความสำคัญของ Good Laboratory Practice (GLP) ในงานวิจัยทางการแพทย์", badges: ["การเรียน"], badgeClasses: ["badge-education"], img: imgLabMicroscope, author: "ดร.เทวัญ อัครจีระพงษ์", date: "1 เม.ย. 2569", excerpt: "GLP เป็นมาตรฐานสำคัญในการดำเนินการวิจัยทางการแพทย์ เพื่อให้ได้ผลที่น่าเชื่อถือและปลอดภัย..." },
  { title: "นวัตกรรมการตรวจวินิจฉัยโรคในระดับโมเลกุล", badges: ["วิจัย", "บทความ"], badgeClasses: ["badge-research", "badge-article"], img: imgPcrLab, author: "ดร.สมชาย ประเสริฐ", date: "28 มี.ค. 2569", excerpt: "เทคนิค PCR และ Next Generation Sequencing กำลังเปลี่ยนแปลงวงการแพทย์..." },
];

const tabbedData: Record<string, typeof activityPosts> = {
  trending: [
    { title: "AI กับอนาคตวิทยาศาสตร์การแพทย์", badge: "บทความ", badgeClass: "badge-article", img: imgAiMedical, date: "9 เม.ย." },
    { title: "เปิดรับสมัคร TCAS รอบ 2/2569", badge: "ประกาศ", badgeClass: "badge-announce", img: tcasBannerImg, date: "8 เม.ย." },
    { title: "นักศึกษาคว้ารางวัลวิจัย", badge: "นักศึกษา", badgeClass: "badge-student", img: imgStudentPresentation, date: "7 เม.ย." },
    { title: "กิจกรรม Lab Safety Day", badge: "กิจกรรม", badgeClass: "badge-activity", img: imgLabSafety, date: "5 เม.ย." },
  ],
  popular: [
    { title: "แนะนำเส้นทางอาชีพบัณฑิต MedSci", badge: "บทความ", badgeClass: "badge-article", img: imgMedicalCareer, date: "6 เม.ย." },
    { title: "หลักสูตรใหม่ พ.ศ. 2567", badge: "ข่าว", badgeClass: "badge-news", img: sduCampusImg, date: "3 เม.ย." },
    { title: "เยี่ยมชมห้อง Lab จุลชีววิทยา", badge: "กิจกรรม", badgeClass: "badge-activity", img: imgLabMicroscope, date: "1 เม.ย." },
    { title: "ทุนวิจัยจาก วช. ประจำปี 2569", badge: "วิจัย", badgeClass: "badge-research", img: imgResearchGrant, date: "28 มี.ค." },
  ],
  latest: [
    { title: "ประกาศรายชื่อผู้มีสิทธิ์สอบสัมภาษณ์", badge: "ประกาศ", badgeClass: "badge-announce", img: imgStudyExam, date: "9 เม.ย." },
    { title: "เสวนาวิชาการ: Biomarkers in Cancer", badge: "วิจัย", badgeClass: "badge-research", img: imgSeminar, date: "7 เม.ย." },
    { title: "ปฐมนิเทศนักศึกษาฝึกงาน", badge: "การเรียน", badgeClass: "badge-education", img: imgOrientation, date: "4 เม.ย." },
    { title: "รับสมัครผู้ช่วยวิจัย 2 ตำแหน่ง", badge: "ประกาศ", badgeClass: "badge-announce", img: imgResearchGrant, date: "2 เม.ย." },
  ],
};

const youMissedItems = [
  { title: "ผลการตรวจประเมิน AUN-QA 4.0 ระดับ Adequate", badge: "ประกาศ", badgeClass: "badge-announce", img: imgAssessment },
  { title: "บรรยากาศห้องปฏิบัติการ Molecular Biology", badge: "การเรียน", badgeClass: "badge-education", img: imgLabMicroscope },
  { title: "กิจกรรมรับน้องสร้างสรรค์ MedSci 2568", badge: "นักศึกษา", badgeClass: "badge-student", img: sduStudentsImg },
  { title: "นักศึกษาฝึกงาน ณ โรงพยาบาลศิริราช", badge: "กิจกรรม", badgeClass: "badge-activity", img: imgHospital },
];

function BreakingNewsTicker() {
  return (
    <div className="bg-white dark:bg-[#1e1e30] border-b border-[#eee] dark:border-[#333] h-[45px] flex items-center overflow-hidden">
      <div className="max-w-[1200px] mx-auto px-4 flex items-center w-full gap-4">
        <span
          className="flex-shrink-0 text-white font-bold text-xs uppercase px-4 py-1.5"
          style={{ background: "#e74c3c", animation: "pulse-badge 2s ease-in-out infinite" }}
        >
          ข่าวล่าสุด
        </span>
        <div className="overflow-hidden flex-1 relative">
          <div className="flex whitespace-nowrap hover:[animation-play-state:paused]" style={{ animation: "marquee 25s linear infinite" }}>
            {[...tickerNews, ...tickerNews].map((t, i) => (
              <span key={i} className="text-sm text-[#333] dark:text-[#ccc] mx-4">
                {t} <span className="mx-2 text-[#ccc]">●</span>
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function HeroGrid() {
  return (
    <div className="max-w-[1200px] mx-auto px-4 py-6">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-1">
        <div className="lg:col-span-2 relative overflow-hidden group cursor-pointer" style={{ minHeight: 350 }}>
          <img src={heroItems[0].img} alt={heroItems[0].title} className="w-full h-full object-cover absolute inset-0 transition-transform duration-500 group-hover:scale-105" />
          <div className="hero-overlay absolute inset-0"></div>
          <div className="absolute bottom-0 left-0 right-0 p-6">
            <span className={`category-badge ${heroItems[0].badgeClass} mb-3 inline-block`}>{heroItems[0].badge}</span>
            <h2 className="text-white font-bold text-2xl lg:text-[28px] leading-[1.25]">{heroItems[0].title}</h2>
            <p className="text-white/70 text-[13px] mt-2"><Clock className="w-3 h-3 inline mr-1" />{heroItems[0].date}</p>
          </div>
        </div>
        <div className="flex flex-col gap-1">
          {heroItems.slice(1).map((item, i) => (
            <div key={i} className="relative overflow-hidden group cursor-pointer flex-1" style={{ minHeight: 170 }}>
              <img src={item.img} alt={item.title} className="w-full h-full object-cover absolute inset-0 transition-transform duration-500 group-hover:scale-105" />
              <div className="hero-overlay absolute inset-0"></div>
              <div className="absolute bottom-0 left-0 right-0 p-4">
                <span className={`category-badge ${item.badgeClass} mb-2 inline-block`}>{item.badge}</span>
                <h3 className="text-white font-bold text-base leading-[1.3]">{item.title}</h3>
                <p className="text-white/70 text-[13px] mt-1"><Clock className="w-3 h-3 inline mr-1" />{item.date}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function NewsGridSection() {
  return (
    <RevealSection className="bg-[#f8f9fa] dark:bg-[#141420] py-10">
      <div className="max-w-[1200px] mx-auto px-4">
        <SectionHeader title="ข่าวสารหลักสูตร" />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {newsGridItems.map((item, i) => (
            <div key={i} className="news-card cursor-pointer group">
              <div className="relative overflow-hidden aspect-video">
                <img src={item.img} alt={item.title} className="w-full h-full object-cover transition-transform duration-300" loading="lazy" decoding="async" />
                <span className={`category-badge ${item.badgeClass} absolute bottom-2 left-2`}>{item.badge}</span>
              </div>
              <div className="p-4">
                <h3 className="text-base font-semibold text-[#222] dark:text-[#e0e0e0] line-clamp-2 leading-[1.35] group-hover:text-[#0d6e6e] transition-colors">{item.title}</h3>
                <p className="text-[13px] text-[#888] mt-2 flex items-center gap-2">
                  <User className="w-3 h-3" />{item.author} · <Clock className="w-3 h-3" />{item.date}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </RevealSection>
  );
}

function FeaturedPosts() {
  return (
    <RevealSection className="bg-white dark:bg-[#1a1a2e] py-10">
      <div className="max-w-[1200px] mx-auto px-4">
        <SectionHeader title="บทความเด่น" />
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
          <div className="lg:col-span-3 cursor-pointer group">
            <div className="overflow-hidden rounded-md">
              <img src={featuredMain.img} alt={featuredMain.title} className="w-full aspect-[16/10] object-cover transition-transform duration-400 group-hover:scale-105" loading="lazy" />
            </div>
            <span className={`category-badge ${featuredMain.badgeClass} mt-4 inline-block`}>{featuredMain.badge}</span>
            <h3 className="text-[22px] font-bold text-[#222] dark:text-white mt-2 group-hover:text-[#0d6e6e] transition-colors">{featuredMain.title}</h3>
            <p className="text-[13px] text-[#888] mt-2 flex items-center gap-2">
              <User className="w-3 h-3" />{featuredMain.author} · <Clock className="w-3 h-3" />{featuredMain.date}
            </p>
          </div>
          <div className="lg:col-span-2 flex flex-col gap-0">
            {featuredSide.map((item, i) => (
              <div key={i} className={`flex gap-3 py-4 cursor-pointer group ${i < featuredSide.length - 1 ? "border-b border-[#eee] dark:border-[#333]" : ""}`}>
                <img src={item.img} alt={item.title} className="w-[100px] h-[70px] object-cover rounded flex-shrink-0" loading="lazy" />
                <div>
                  <span className={`category-badge ${item.badgeClass} text-[10px] mb-1 inline-block`}>{item.badge}</span>
                  <h4 className="text-[15px] font-semibold text-[#222] dark:text-[#e0e0e0] line-clamp-2 group-hover:text-[#0d6e6e] transition-colors">{item.title}</h4>
                  <p className="text-[12px] text-[#999] mt-1">{item.date}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </RevealSection>
  );
}

function PostsListSection() {
  return (
    <RevealSection className="bg-[#f8f9fa] dark:bg-[#141420] py-10">
      <div className="max-w-[1200px] mx-auto px-4">
        <SectionHeader title="กิจกรรมนักศึกษา" />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-0">
          {activityPosts.map((item, i) => (
            <div key={i} className="flex gap-3.5 items-center py-3 px-3 border-b border-[#f0f0f0] dark:border-[#2a2a3e] hover:bg-white dark:hover:bg-[#1e1e30] transition-colors cursor-pointer group">
              <img src={item.img} alt={item.title} className="w-[90px] h-[65px] object-cover rounded flex-shrink-0" loading="lazy" />
              <div>
                <span className={`category-badge ${item.badgeClass} text-[10px] mb-1 inline-block`}>{item.badge}</span>
                <h4 className="text-[15px] font-semibold text-[#222] dark:text-[#e0e0e0] line-clamp-2 group-hover:text-[#0d6e6e] transition-colors">{item.title}</h4>
                <p className="text-[12px] text-[#999] mt-1"><Clock className="w-3 h-3 inline mr-1" />{item.date}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </RevealSection>
  );
}

function Posts3ColSlider() {
  const [offset, setOffset] = useState(0);
  const max = Math.max(0, researchPosts.length - 3);
  return (
    <RevealSection className="bg-white dark:bg-[#1a1a2e] py-10">
      <div className="max-w-[1200px] mx-auto px-4">
        <SectionHeader title="ผลงานวิจัย" slider onPrev={() => setOffset(o => Math.max(0, o - 1))} onNext={() => setOffset(o => Math.min(max, o + 1))} />
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {researchPosts.slice(offset, offset + 3).map((item, i) => (
            <div key={i} className="news-card cursor-pointer group">
              <div className="relative overflow-hidden aspect-video">
                <img src={item.img} alt={item.title} className="w-full h-full object-cover transition-transform duration-300" loading="lazy" />
                <span className={`category-badge ${item.badgeClass} absolute bottom-2 left-2`}>{item.badge}</span>
              </div>
              <div className="p-4">
                <h3 className="text-base font-semibold text-[#222] dark:text-[#e0e0e0] line-clamp-2 group-hover:text-[#0d6e6e] transition-colors">{item.title}</h3>
                <p className="text-[13px] text-[#888] mt-2"><User className="w-3 h-3 inline mr-1" />{item.author} · <Clock className="w-3 h-3 inline mr-1" />{item.date}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </RevealSection>
  );
}

function LatestNewsSection() {
  return (
    <RevealSection className="bg-[#f8f9fa] dark:bg-[#141420] py-10">
      <div className="max-w-[1200px] mx-auto px-4">
        <SectionHeader title="บทความล่าสุด" />
        <div className="space-y-0">
          {latestArticles.map((item, i) => (
            <div key={i} className={`flex flex-col md:flex-row gap-6 cursor-pointer group ${i < latestArticles.length - 1 ? "border-b border-[#eee] dark:border-[#2a2a3e] pb-6 mb-6" : ""}`}>
              <img src={item.img} alt={item.title} className="w-full md:w-[300px] h-[200px] object-cover rounded-md flex-shrink-0" loading="lazy" />
              <div className="flex-1">
                <div className="flex gap-1.5 mb-2">
                  {item.badges.map((b, bi) => (
                    <span key={bi} className={`category-badge ${item.badgeClasses[bi]}`}>{b}</span>
                  ))}
                </div>
                <h3 className="text-xl font-bold text-[#1a1a2e] dark:text-white leading-[1.3] group-hover:text-[#0d6e6e] transition-colors">{item.title}</h3>
                <p className="text-[13px] text-[#888] mt-2 flex items-center gap-2">
                  <User className="w-3 h-3" />{item.author} · <Clock className="w-3 h-3" />{item.date}
                </p>
                <p className="text-[15px] text-[#555] dark:text-[#999] leading-[1.6] mt-2 line-clamp-2">{item.excerpt}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </RevealSection>
  );
}

function ProfessorSpotlight() {
  return (
    <RevealSection className="bg-white dark:bg-[#1a1a2e] py-10">
      <div className="max-w-[1200px] mx-auto px-4">
        <div className="bg-[#f5f7fa] dark:bg-[#1e1e30] rounded-lg p-8 md:p-10 flex flex-col md:flex-row items-center gap-6 text-center md:text-left">
          <img
            src={chairmanImg}
            alt="ผศ.ดร.ยุทธนา พิมพ์ทองงาม"
            className="w-[120px] h-[120px] rounded-full object-cover flex-shrink-0 border-4 border-[#0d6e6e] shadow-lg"
            loading="lazy"
          />
          <div className="flex-1">
            <h3 className="text-2xl font-bold text-[#1a1a2e] dark:text-white">ผศ.ดร.ยุทธนา พิมพ์ทองงาม</h3>
            <p className="text-sm text-[#0d6e6e] font-semibold uppercase mt-1">ประธานหลักสูตร</p>
            <p className="text-[15px] text-[#555] dark:text-[#999] leading-[1.6] mt-3">
              หลักสูตรวิทยาศาสตร์การแพทย์ มหาวิทยาลัยสวนดุสิต มุ่งผลิตบัณฑิตที่มีความรู้ความสามารถด้านวิทยาศาสตร์การแพทย์ พร้อมทักษะการวิจัยและการประยุกต์ใช้เทคโนโลยีสมัยใหม่ เพื่อตอบสนองความต้องการของวงการสาธารณสุขไทย
            </p>
            <div className="flex items-center gap-2.5 mt-4 justify-center md:justify-start">
              {[
                { icon: <Facebook className="w-4 h-4" />, label: "Facebook" },
                { icon: <LineSvg className="w-4 h-4" />, label: "Line" },
                { icon: <Mail className="w-4 h-4" />, label: "Email" },
                { icon: <Globe className="w-4 h-4" />, label: "Website" },
              ].map((s, i) => (
                <a key={i} href="#" className="w-9 h-9 rounded-full border border-[#ddd] dark:border-[#444] flex items-center justify-center text-[#888] hover:text-white hover:bg-[#0d6e6e] hover:border-[#0d6e6e] transition-all" aria-label={s.label}>{s.icon}</a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </RevealSection>
  );
}

function PostsCarousel() {
  const scrollRef = useRef<HTMLDivElement>(null);
  const scroll = (dir: number) => {
    if (scrollRef.current) scrollRef.current.scrollBy({ left: dir * 300, behavior: "smooth" });
  };
  const carouselItems = [...newsGridItems, ...heroItems.map(h => ({ ...h, author: "MedSci" }))];
  return (
    <RevealSection className="bg-[#f8f9fa] dark:bg-[#141420] py-10">
      <div className="max-w-[1200px] mx-auto px-4">
        <SectionHeader title="ข่าวเพิ่มเติม" slider onPrev={() => scroll(-1)} onNext={() => scroll(1)} />
        <div ref={scrollRef} className="flex gap-5 overflow-x-auto snap-x snap-mandatory pb-2" style={{ scrollbarWidth: "none" }}>
          {carouselItems.map((item, i) => (
            <div key={i} className="flex-shrink-0 w-[280px] h-[320px] relative overflow-hidden rounded-md cursor-pointer group snap-start">
              <img src={item.img} alt={item.title} className="w-full h-full object-cover absolute inset-0 transition-transform duration-400 group-hover:scale-105" loading="lazy" />
              <div className="hero-overlay absolute inset-0"></div>
              <div className="absolute bottom-0 left-0 right-0 p-4">
                <span className={`category-badge ${item.badgeClass} mb-2 inline-block`}>{item.badge}</span>
                <h3 className="text-white font-semibold text-[15px] leading-[1.3] line-clamp-2">{item.title}</h3>
                <p className="text-white/70 text-[12px] mt-1"><Clock className="w-3 h-3 inline mr-1" />{item.date}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </RevealSection>
  );
}

function TabbedPosts() {
  const [tab, setTab] = useState<"trending" | "popular" | "latest">("trending");
  const tabs = [
    { key: "trending" as const, label: "🔥 กำลังมาแรง" },
    { key: "popular" as const, label: "⭐ ยอดนิยม" },
    { key: "latest" as const, label: "🕐 ล่าสุด" },
  ];
  return (
    <RevealSection className="bg-white dark:bg-[#1a1a2e] py-10">
      <div className="max-w-[1200px] mx-auto px-4">
        <div className="flex border-b border-[#eee] dark:border-[#333] mb-6">
          {tabs.map((t) => (
            <button
              key={t.key}
              onClick={() => setTab(t.key)}
              className={`px-5 py-3 text-[15px] font-medium transition-colors ${
                tab === t.key ? "text-[#0d6e6e] border-b-[3px] border-[#0d6e6e] font-bold" : "text-[#666] hover:text-[#0d6e6e]"
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-0" style={{ animation: "fade-in 0.3s ease" }}>
          {tabbedData[tab].map((item, i) => (
            <div key={`${tab}-${i}`} className="flex gap-3 items-center py-3 px-3 border-b border-[#f0f0f0] dark:border-[#2a2a3e] hover:bg-[#fafafa] dark:hover:bg-[#222] transition-colors cursor-pointer group">
              <img src={item.img} alt={item.title} className="w-[80px] h-[60px] object-cover rounded flex-shrink-0" loading="lazy" />
              <div>
                <span className={`category-badge ${item.badgeClass} text-[10px] mb-1 inline-block`}>{item.badge}</span>
                <h4 className="text-[14px] font-semibold text-[#222] dark:text-[#e0e0e0] line-clamp-2 group-hover:text-[#0d6e6e] transition-colors">{item.title}</h4>
                <p className="text-[12px] text-[#999] mt-0.5">{item.date}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </RevealSection>
  );
}

function YouMissed() {
  return (
    <RevealSection className="bg-[#f8f9fa] dark:bg-[#141420] py-10">
      <div className="max-w-[1200px] mx-auto px-4">
        <SectionHeader title="บทความที่คุณอาจพลาด" />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {youMissedItems.map((item, i) => (
            <div key={i} className="relative overflow-hidden rounded-md cursor-pointer group aspect-[4/3]">
              <img src={item.img} alt={item.title} className="w-full h-full object-cover absolute inset-0 transition-transform duration-400 group-hover:scale-105" loading="lazy" />
              <div className="hero-overlay absolute inset-0"></div>
              <span className={`category-badge ${item.badgeClass} absolute top-3 left-3`}>{item.badge}</span>
              <div className="absolute bottom-0 left-0 right-0 p-4">
                <h3 className="text-white font-semibold text-[15px] leading-[1.3]">{item.title}</h3>
              </div>
            </div>
          ))}
        </div>
      </div>
    </RevealSection>
  );
}

export default function HomePage() {
  return (
    <>
      <BreakingNewsTicker />
      <HeroGrid />
      <NewsGridSection />
      <FeaturedPosts />
      <PostsListSection />
      <Posts3ColSlider />
      <LatestNewsSection />
      <ProfessorSpotlight />
      <PostsCarousel />
      <TabbedPosts />
      <YouMissed />
    </>
  );
}
