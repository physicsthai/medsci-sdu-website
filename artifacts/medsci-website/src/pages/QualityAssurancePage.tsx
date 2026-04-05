import PageHeader from "@/components/PageHeader";
import { Link } from "wouter";
import {
  Target,
  BookOpen,
  GraduationCap,
  ClipboardCheck,
  Users,
  HeartHandshake,
  Building2,
  TrendingUp,
  ChevronDown,
  CheckCircle2,
  ArrowRight,
  AlertTriangle,
  Award,
} from "lucide-react";
import { useState } from "react";

type SubCriterion = {
  code: string;
  text: string;
  score: number | null;
  strengths: string[];
  improvements: string[];
};

type Criterion = {
  id: number;
  icon: typeof Target;
  title: string;
  titleEn: string;
  overallScore: number | null;
  color: string;
  iconColor: string;
  subcriteria: SubCriterion[];
  relatedPage: string | null;
  relatedLabel: string | null;
};

const aunQaCriteria: Criterion[] = [
  {
    id: 1,
    icon: Target,
    title: "ผลลัพธ์การเรียนรู้ที่คาดหวัง",
    titleEn: "Expected Learning Outcomes",
    overallScore: 3,
    color: "bg-blue-50 text-blue-700 border-blue-200",
    iconColor: "bg-blue-100 text-blue-700",
    subcriteria: [
      {
        code: "1.1",
        text: "PLOs พัฒนาตาม Learning Taxonomy สอดคล้องกับวิสัยทัศน์/พันธกิจมหาวิทยาลัย และสื่อสารให้ผู้มีส่วนได้ส่วนเสียทราบ",
        score: 3,
        strengths: [
          "หลักสูตร พ.ศ.2567 กำหนด PLOs 9 ข้อจากความต้องการของผู้มีส่วนได้ส่วนเสียภายในและภายนอก เช่น มาตรฐานคุณวุฒิ พ.ศ.2565 วิสัยทัศน์ พันธกิจ อัตลักษณ์ของมหาวิทยาลัย ใช้ Bloom's Taxonomy ใน Cognitive domain และ Affective domain",
          "สื่อสาร PLOs ผ่านเอกสาร OBE2 Website ของหลักสูตร/คณะ การประชุมอาจารย์ และการปฐมนิเทศ",
        ],
        improvements: [
          "พิจารณาการกำหนด PLO ที่มีส่วนขยาย เพื่อแสดงสมรรถนะที่จะเกิดกับผู้เรียนได้ชัดเจนยิ่งขึ้น",
          "พิจารณาทบทวนการระบุโดเมนและระดับการเรียนรู้ของ Bloom's Taxonomy ให้ครอบคลุมทั้ง 3 domains",
          "พิจารณาประเมินประสิทธิผลของการสื่อสาร PLOs โดยเฉพาะกลุ่มอาจารย์และนักศึกษา",
        ],
      },
      {
        code: "1.2",
        text: "CLOs ของทุกรายวิชา สอดคล้องกับ PLOs ของหลักสูตร (Curriculum Mapping)",
        score: 3,
        strengths: [
          "มีการกำหนด CLOs และแสดงความเชื่อมโยงกับ PLOs ใน OBE3",
        ],
        improvements: [
          "พิจารณาทบทวนการออกแบบหลักสูตรตามแนวทาง Backward Curriculum Design (BCD) ให้สมบูรณ์ เพื่อให้ได้แผนที่กระจายความรับผิดชอบ PLOs สู่รายวิชาที่มีระดับน้ำหนักความรับผิดชอบ",
          "ทบทวนข้อความของ CLOs ของทุกรายวิชาให้ใช้คำกริยาที่วัดและประเมินผลได้อย่างชัดเจน",
        ],
      },
      {
        code: "1.3",
        text: "PLOs ครอบคลุมทั้ง Generic Outcomes และ Subject Specific Outcomes",
        score: 4,
        strengths: [
          "PLOs 9 ข้อ ประกอบด้วยผลลัพธ์การเรียนรู้เฉพาะสาขาและผลลัพธ์การเรียนรู้ทั่วไป",
        ],
        improvements: [
          "พิจารณาทบทวนการกำหนดว่า PLO3 4 6 และ 7 เป็น Generic Outcome เนื่องจากมีสาระที่สอดคล้องกับ Subject Specific Outcome ด้วย",
          "พิจารณาสำรวจความต้องการด้านสมรรถนะจากผู้มีส่วนได้ส่วนเสียภายนอกอย่างสม่ำเสมอ",
        ],
      },
      {
        code: "1.4",
        text: "ความต้องการของผู้มีส่วนได้ส่วนเสียภายนอก สะท้อนใน PLOs",
        score: 4,
        strengths: [
          "หลักสูตรเก็บรวบรวมความต้องการของผู้มีส่วนได้ส่วนเสียที่เป็นตลาดแรงงานทั้งภาครัฐและเอกชน โดยการสัมภาษณ์และแบบสอบถาม และนำมากำหนด PLOs",
        ],
        improvements: [
          "พิจารณาแสดงกระบวนการกลั่นกรองข้อมูลนำเข้าทั้งหมด เพื่อทำให้มั่นใจว่ากำหนด PLOs ที่ตอบความต้องการของภาคแรงงานอย่างครอบคลุม",
        ],
      },
      {
        code: "1.5",
        text: "นักศึกษาบรรลุ PLOs เมื่อสำเร็จการศึกษา (มีระบบการวัดและยืนยัน)",
        score: 3,
        strengths: [
          "หลักสูตรมีแนวทางในการประเมินการบรรลุ PLOs ทั้งทางตรงและทางอ้อม",
        ],
        improvements: [
          "พิจารณาวางแนวทางการประเมินผลสัมฤทธิ์ PLOs แบบทางตรง โดยเชื่อมโยง PLO แต่ละข้อกับผลการเรียนจากรายวิชาที่รับผิดชอบหลัก รวมทั้งประเมินทางอ้อมโดยผู้ใช้บัณฑิตและศิษย์เก่า",
        ],
      },
    ],
    relatedPage: "/about",
    relatedLabel: "ดู PLOs ทั้ง 9 ข้อ",
  },
  {
    id: 2,
    icon: BookOpen,
    title: "โครงสร้างและเนื้อหาหลักสูตร",
    titleEn: "Programme Structure and Content",
    overallScore: 3,
    color: "bg-emerald-50 text-emerald-700 border-emerald-200",
    iconColor: "bg-emerald-100 text-emerald-700",
    subcriteria: [
      {
        code: "2.1",
        text: "ข้อมูลหลักสูตรและรายวิชาครบถ้วน ทันสมัย และสื่อสารไปยังผู้มีส่วนได้ส่วนเสีย",
        score: 3,
        strengths: [
          "OBE2 และ OBE3 มีรายละเอียดที่สำคัญตาม Guide to AUN-QA V4.0 และสื่อสารเผยแพร่ผ่านการประชุม ปฐมนิเทศ ชี้แจงในคาบแรก และ Website",
        ],
        improvements: [
          "พิจารณารายงานรายละเอียดข้อมูลที่สำคัญของ OBE2 และประเมินประสิทธิผลของการสื่อสารข้อมูลให้กับผู้มีส่วนได้ส่วนเสีย",
        ],
      },
      {
        code: "2.2",
        text: "การออกแบบหลักสูตร Constructive Alignment กับ PLOs (Curriculum Mapping)",
        score: 2,
        strengths: [
          "ออกแบบกลยุทธ์การเรียนการสอนและการประเมินผู้เรียนจาก PLO",
        ],
        improvements: [
          "พิจารณาใช้แนวทาง Backward Curriculum Design (BCD) ในการออกแบบหลักสูตร โดยใช้ PLOs เป็นตัวตั้งในการกำหนดเนื้อหาสาระ โครงสร้างหลักสูตร และ Curriculum Mapping",
        ],
      },
      {
        code: "2.3",
        text: "มี feedback จากผู้มีส่วนได้ส่วนเสียภายนอกในการออกแบบหลักสูตร",
        score: 3,
        strengths: [
          "หลักสูตรเก็บรวบรวมข้อมูลป้อนกลับจากผู้มีส่วนได้ส่วนเสียภายในและภายนอก มาปรับปรัชญาและโครงสร้างหลักสูตร",
        ],
        improvements: [
          "พิจารณาเชื่อมโยงข้อมูลป้อนกลับจากผู้มีส่วนได้ส่วนเสียภายนอกกับการออกแบบหลักสูตรอย่างชัดเจน เช่น การปรับปรุงเนื้อหา การเปิดรายวิชาใหม่",
        ],
      },
      {
        code: "2.4",
        text: "แต่ละรายวิชามีส่วนร่วมในการบรรลุ PLOs อย่างชัดเจน",
        score: 3,
        strengths: [
          "หลักสูตรมีการกระจายความรับผิดชอบ PLOs สู่รายวิชาอย่างมีระดับน้ำหนัก 3 ระดับ (จาก มคอ.2)",
        ],
        improvements: [
          "ทบทวนการกระจายความรับผิดชอบ PLOs สู่รายวิชาโดยใช้การออกแบบหลักสูตรเป็นฐาน เพื่อนำไปสู่การกำหนด CLOs ที่สอดคล้อง",
        ],
      },
      {
        code: "2.5",
        text: "รายวิชาเรียงลำดับอย่างเป็นระบบ (พื้นฐาน → เฉพาะทาง) และบูรณาการ",
        score: 4,
        strengths: [
          "หลักสูตรมีการจัดลำดับรายวิชาจากพื้นฐานวิทยาศาสตร์ → เฉพาะสาขา → บูรณาการเพื่อทำวิจัยและฝึกประสบการณ์วิชาชีพ/สหกิจศึกษา",
        ],
        improvements: [
          "พิจารณาทบทวนการกำหนด YLOs ให้สอดคล้องและครอบคลุม PLOs และเชื่อมโยงกับรายวิชาในแต่ละชั้นปี",
        ],
      },
      {
        code: "2.6",
        text: "มีทางเลือกให้นักศึกษา (วิชาเลือก/วิชาเลือกเสรี)",
        score: 3,
        strengths: [
          "หลักสูตรเปิดโอกาสให้ผู้เรียนเลือกรายวิชาเอกเลือกไม่น้อยกว่า 9 หน่วยกิต และแบ่งรายวิชาเลือกเป็น 3 กลุ่ม",
        ],
        improvements: [
          "พิจารณาแสดงกระบวนการเลือกรายวิชาเลือก เพื่อสะท้อนความยืดหยุ่นของหลักสูตร",
        ],
      },
      {
        code: "2.7",
        text: "มีการทบทวนหลักสูตรเป็นระยะตามวงจร PDCA",
        score: 3,
        strengths: [
          "หลักสูตรมีการทบทวน 2 ระดับ คือ การปรับปรุงย่อยและการปรับปรุงใหญ่ โดยใช้ข้อมูลจากผู้มีส่วนได้ส่วนเสียภายนอกและภายใน",
        ],
        improvements: [
          "พิจารณาสำรวจข้อมูลจากกลุ่มผู้มีส่วนได้ส่วนเสียภาคแรงงาน และผลประเมินการบรรลุ ELOs มาปรับปรุงหลักสูตรอย่างต่อเนื่อง",
        ],
      },
    ],
    relatedPage: "/curriculum",
    relatedLabel: "ดูโครงสร้างหลักสูตร",
  },
  {
    id: 3,
    icon: GraduationCap,
    title: "แนวทางการเรียนการสอน",
    titleEn: "Teaching and Learning Approach",
    overallScore: 3,
    color: "bg-purple-50 text-purple-700 border-purple-200",
    iconColor: "bg-purple-100 text-purple-700",
    subcriteria: [
      {
        code: "3.1",
        text: "ปรัชญาการศึกษาชัดเจน สื่อสารทั่วถึง สะท้อนในกิจกรรมการเรียนการสอน",
        score: 2,
        strengths: [
          "มหาวิทยาลัยสวนดุสิต มีปรัชญาการศึกษาที่มุ่งสร้างบัณฑิตให้มีบุคลิกสวนดุสิต มีความรู้ จริยธรรม ทักษะวิชาชีพ ผ่านการลงมือปฏิบัติจริง",
        ],
        improvements: [
          "พิจารณาการสื่อสารปรัชญาการศึกษาแก่ผู้มีส่วนได้ส่วนเสีย รวมถึงการนำปรัชญาการศึกษามาออกแบบกิจกรรมการเรียนการสอนเพื่อส่งเสริมอัตลักษณ์เฉพาะของมหาวิทยาลัย",
        ],
      },
      {
        code: "3.2",
        text: "กิจกรรมการเรียนการสอนให้ผู้เรียนมีส่วนร่วมอย่างรับผิดชอบ",
        score: 4,
        strengths: [
          "หลักสูตรให้นักศึกษามีส่วนร่วมในการประเมินผลงานของเพื่อน (Peer Evaluation)",
        ],
        improvements: [],
      },
      {
        code: "3.3",
        text: "กิจกรรมเน้น Active Learning",
        score: 4,
        strengths: [
          "การจัดการเรียนการสอนหลากหลาย เช่น PBL, Project-Based Learning, Research-Based Learning, Cooperative Learning, Inquiry-based Learning",
        ],
        improvements: [
          "พิจารณาความเชื่อมโยงของการจัดการเรียนการสอนแบบเชิงรุกให้สอดคล้องต่อผลลัพธ์การเรียนรู้ของรายวิชา",
        ],
      },
      {
        code: "3.4",
        text: "ส่งเสริมการเรียนรู้ตลอดชีวิต (Lifelong Learning)",
        score: 2,
        strengths: [
          "หลักสูตรปลูกฝังทักษะการเรียนรู้ตลอดชีวิตที่คำนึงถึงทักษะในอนาคต ผ่านรายวิชาภาษาอังกฤษ เทคโนโลยีดิจิทัล",
          "มีแนวทางกำหนดทักษะการเรียนรู้ตลอดชีวิต ได้แก่ ทักษะด้านวิจัย ความเป็นผู้ประกอบการ การนำเสนอ และ Big Data",
        ],
        improvements: [
          "พิจารณากำหนดทักษะการเรียนรู้ตลอดชีวิตที่สำคัญของหลักสูตรให้ส่งเสริมอัตลักษณ์ของนักศึกษาและบัณฑิต รวมถึงแนวทางการวัดประเมินทักษะเหล่านี้กับนักศึกษาแต่ละคน",
        ],
      },
      {
        code: "3.5",
        text: "ส่งเสริมแนวคิดสร้างสรรค์ นวัตกรรม และความเป็นผู้ประกอบการ",
        score: 4,
        strengths: [
          "หลักสูตรส่งเสริมแนวคิดการเป็นผู้ประกอบการโดยจัดให้มีกลุ่มวิชาธุรกิจและกฎหมายด้านสุขภาพ 9 หน่วยกิต",
          "รายวิชาสหกิจศึกษาสร้างความคิดสร้างสรรค์และนวัตกรรมจากการแก้ปัญหาโจทย์จากสถานประกอบการ",
        ],
        improvements: [
          "สร้างความเชื่อมั่นว่ากิจกรรมที่หลักสูตรกำหนดทำให้นักศึกษาเกิดแนวคิดใหม่ ความคิดสร้างสรรค์ นวัตกรรม และทักษะความเป็นผู้ประกอบการจริง",
        ],
      },
      {
        code: "3.6",
        text: "กระบวนการเรียนการสอนได้รับการปรับปรุงอย่างต่อเนื่อง",
        score: 3,
        strengths: [
          "หลักสูตรมีการนำผลการประเมินการสอนและข้อเสนอแนะจากนักศึกษามาวางแผนและปรับปรุงกลยุทธ์การสอน ผ่านระบบการทวนสอบรายวิชา",
        ],
        improvements: [
          "พิจารณากระบวนการทบทวนการจัดการเรียนการสอนให้สอดคล้องกับ CLOs รวมถึงนำข้อมูลจากภาคการทำงานมาปรับปรุง",
        ],
      },
    ],
    relatedPage: null,
    relatedLabel: null,
  },
  {
    id: 4,
    icon: ClipboardCheck,
    title: "การประเมินผลนักศึกษา",
    titleEn: "Student Assessment",
    overallScore: 3,
    color: "bg-amber-50 text-amber-700 border-amber-200",
    iconColor: "bg-amber-100 text-amber-700",
    subcriteria: [
      {
        code: "4.1",
        text: "วิธีการประเมินหลากหลาย Constructive Alignment กับ CLOs/PLOs",
        score: 4,
        strengths: [
          "หลักสูตรมีการวัดประเมินที่หลากหลายทั้ง Formative และ Summative สอดคล้องกับ CLOs",
        ],
        improvements: [],
      },
      {
        code: "4.2",
        text: "นโยบายการประเมินและอุทธรณ์ชัดเจน สื่อสารนักศึกษา",
        score: 4,
        strengths: [
          "ใช้ข้อบังคับมหาวิทยาลัยสวนดุสิต ว่าด้วยการจัดการศึกษาระดับปริญญาตรี พ.ศ.2566 เป็นกรอบนโยบาย",
          "มีเจ้าหน้าที่สายสนับสนุนเป็นบุคคลกลางรับเรื่องร้องทุกข์ รวมถึงการวัดประเมินผู้เรียน",
        ],
        improvements: [
          "การสื่อสารนโยบายการวัดประเมินผลและระบบอุทธรณ์ร้องทุกข์ให้นักศึกษาทราบอย่างทั่วถึง",
        ],
      },
      {
        code: "4.3",
        text: "มาตรฐานและขั้นตอนการประเมินความก้าวหน้าและการสำเร็จการศึกษา",
        score: 4,
        strengths: [
          "มาตรฐานสภาพนักศึกษาและการสำเร็จการศึกษาเป็นไปตามข้อบังคับมหาวิทยาลัย พ.ศ.2566 และประกาศด้านภาษาอังกฤษ พ.ศ.2563",
        ],
        improvements: [],
      },
      {
        code: "4.4",
        text: "มี Rubrics เกณฑ์การให้คะแนน กำหนดเวลา เพื่อความถูกต้องและเป็นธรรม",
        score: 4,
        strengths: [
          "มีการใช้เกณฑ์รูบริคในการประเมินชิ้นงานที่ต้องแสดงทักษะการปฏิบัติ",
          "มีการใช้ marking scheme ในการทำเฉลยข้ออัตนัย",
        ],
        improvements: [],
      },
      {
        code: "4.5",
        text: "วิธีการประเมินวัดการบรรลุ PLOs ของหลักสูตร",
        score: 3,
        strengths: [
          "เครื่องมือวัดประเมินการบรรลุผลลัพธ์การเรียนรู้ทั้งระดับรายวิชาและระดับหลักสูตรมีความน่าเชื่อถือ",
        ],
        improvements: [
          "พิจารณาทบทวนวิธีการวัดประเมินผลการบรรลุผลลัพธ์การเรียนรู้ระดับหลักสูตร",
        ],
      },
      {
        code: "4.6",
        text: "ให้ข้อมูลป้อนกลับแก่ผู้เรียนทันเวลา",
        score: 4,
        strengths: [
          "หลักสูตรมีนโยบายการให้ข้อมูลป้อนกลับหลายช่องทาง เช่น ในชั้นเรียน ห้องปฏิบัติการ ผ่านระบบ LMS และระหว่างฝึกประสบการณ์วิชาชีพ",
        ],
        improvements: [],
      },
      {
        code: "4.7",
        text: "กระบวนการประเมินได้รับการทบทวนและปรับปรุงอย่างต่อเนื่อง",
        score: 3,
        strengths: [
          "หลักสูตรนำผลการประเมินการสอนและข้อเสนอแนะจากนักศึกษามาวางแผนและปรับปรุงการวัดประเมินผลในปีถัดไป ผ่านระบบทวนสอบรายวิชา",
        ],
        improvements: [
          "พิจารณากระบวนการทบทวนการวัดประเมินผลผู้เรียนให้สอดคล้องกับ CLOs รวมถึงนำข้อมูลจากภาคการทำงานมาปรับปรุง",
        ],
      },
    ],
    relatedPage: null,
    relatedLabel: null,
  },
  {
    id: 5,
    icon: Users,
    title: "อาจารย์",
    titleEn: "Academic Staff",
    overallScore: 4,
    color: "bg-rose-50 text-rose-700 border-rose-200",
    iconColor: "bg-rose-100 text-rose-700",
    subcriteria: [
      {
        code: "5.1",
        text: "แผนบุคลากรสายวิชาการมีขีดความสามารถเพียงพอ",
        score: 4,
        strengths: [
          "หลักสูตรแสดงให้เห็นถึงการวางแผนอัตรากำลังบุคลากรสายวิชาการ การเลื่อนขั้น แผนการเกษียณ ที่มีทั้งคุณภาพและปริมาณเพียงพอ",
        ],
        improvements: [],
      },
      {
        code: "5.2",
        text: "ภาระงานอาจารย์ได้รับการวัดและติดตาม",
        score: 3,
        strengths: [
          "มีการวัดประเมินภาระงานบุคลากรสายวิชาการครอบคลุมทั้งพันธกิจด้านการสอน วิจัย และบริการวิชาการ",
        ],
        improvements: [
          "สร้างความชัดเจนถึงวิธีการคำนวณภาระงานของคณาจารย์ที่สามารถนำมาใช้ในการบริหารจัดการให้เหมาะสมและสมดุล",
        ],
      },
      {
        code: "5.3",
        text: "สมรรถนะอาจารย์ได้รับการกำหนด ประเมิน และสื่อสาร",
        score: 3,
        strengths: [
          "หลักสูตรกำหนดสมรรถนะที่จำเป็นสำหรับอาจารย์ โดยพิจารณาจากคุณวุฒิและความเชี่ยวชาญที่สอดคล้องกับรายวิชา",
        ],
        improvements: [
          "พิจารณาสมรรถนะของบุคลากรสายวิชาการที่จำเป็นสำหรับหลักสูตร โดยเฉพาะสมรรถนะการจัดการหลักสูตรแบบ OBE",
        ],
      },
      {
        code: "5.4",
        text: "ภาระงานที่มอบหมายเหมาะสมกับคุณวุฒิ ประสบการณ์ และความถนัด",
        score: 4,
        strengths: [
          "หลักสูตรจัดการภาระงานให้กับอาจารย์ผู้สอนที่มีความเชี่ยวชาญ ประสบการณ์ และความถนัด",
        ],
        improvements: [],
      },
      {
        code: "5.5",
        text: "ระบบเลื่อนตำแหน่งตามระบบคุณธรรม",
        score: 4,
        strengths: [
          "การเลื่อนตำแหน่งเป็นไปตามระเบียบมหาวิทยาลัย โดยประเมินด้านการสอน วิจัย และบริการวิชาการ อย่างเป็นธรรม",
        ],
        improvements: [],
      },
      {
        code: "5.6",
        text: "สิทธิ สวัสดิการ บทบาท และจรรยาบรรณอาจารย์",
        score: 4,
        strengths: [
          "บทบาทหน้าที่ตามข้อบังคับมหาวิทยาลัย พ.ศ.2559 สิทธิประโยชน์ผ่านกองทุนสวัสดิการ จรรยาบรรณตามข้อบังคับ พ.ศ.2560",
        ],
        improvements: [],
      },
      {
        code: "5.7",
        text: "ความต้องการการฝึกอบรมและพัฒนาอาจารย์ได้รับการระบุอย่างเป็นระบบ",
        score: 3,
        strengths: [
          "มีการสำรวจความต้องการพัฒนาตนเองของอาจารย์ผ่านระบบที่กำหนดไว้ มีการนำแผนไปสู่การปฏิบัติและแลกเปลี่ยนเรียนรู้",
        ],
        improvements: [
          "พิจารณาการพัฒนาตนเองของอาจารย์ที่ผลักดันให้มีสมรรถนะจัดการเรียนรู้แบบ OBE และให้ผู้เรียนบรรลุผลลัพธ์การเรียนรู้ทุกระดับ",
        ],
      },
      {
        code: "5.8",
        text: "ระบบบริหารผลการปฏิบัติงาน รางวัล และการยกย่อง",
        score: 4,
        strengths: [
          "มีการวัดประเมินประสิทธิภาพการปฏิบัติงาน คุณภาพการสอนถูกประเมินโดยนักศึกษาและคณะ คุณภาพวิจัยประเมินจากผลงานวิชาการ",
        ],
        improvements: [],
      },
    ],
    relatedPage: "/faculty",
    relatedLabel: "ดูข้อมูลอาจารย์",
  },
  {
    id: 6,
    icon: HeartHandshake,
    title: "บริการสนับสนุนนักศึกษา",
    titleEn: "Student Support Services",
    overallScore: 3,
    color: "bg-teal-50 text-teal-700 border-teal-200",
    iconColor: "bg-teal-100 text-teal-700",
    subcriteria: [
      {
        code: "6.1",
        text: "นโยบายการรับนักศึกษา เกณฑ์คัดเลือก สื่อสารทั่วถึง",
        score: 4,
        strengths: [
          "มีนโยบายในการรับเข้าศึกษา วิธีการ และเกณฑ์ในการคัดเลือกที่ชัดเจน มีการสื่อสาร ประกาศ และเผยแพร่",
        ],
        improvements: [],
      },
      {
        code: "6.2",
        text: "แผนบริการวิชาการและบริการทั่วไปทั้งระยะสั้นและระยะยาว",
        score: 3,
        strengths: [
          "มีการให้บริการผู้เรียนในด้านต่าง ๆ ทั้งบริการวิชาการและบริการด้านการใช้ชีวิตของผู้เรียน",
        ],
        improvements: [
          "ควรจัดทำแผนบริการผู้เรียนทั้งระยะสั้นและระยะยาวที่ชัดเจน กำหนดกรอบเวลา เป้าหมาย ผู้รับผิดชอบ สื่อสารให้ผู้เรียนทราบ",
        ],
      },
      {
        code: "6.3",
        text: "ระบบติดตามผลการเรียน ความก้าวหน้า และภาระงานนักศึกษา",
        score: 3,
        strengths: [
          "มีระบบในการติดตามความก้าวหน้าของผู้เรียน ผลการเรียน และมีระบบอาจารย์ที่ปรึกษา",
        ],
        improvements: [
          "ควรมีระบบในการติดตามดูแลภาระงานของผู้เรียนอย่างชัดเจน เพื่อให้ผู้เรียนบริหารจัดการภาระงานตนเองได้",
        ],
      },
      {
        code: "6.4",
        text: "กิจกรรมเสริมหลักสูตร (Co-Curricular Activities)",
        score: 4,
        strengths: [
          "มีการจัดกิจกรรมเสริมหลักสูตร เช่น อบรมเสริมทักษะ การประกวดแข่งขัน ที่ผลักดันการพัฒนาประสบการณ์การเรียนรู้",
          "ผู้เรียนที่ผ่านการอบรมจะได้รับใบประกาศนียบัตรสำหรับสะสมไว้ใช้ในการสมัครงาน",
        ],
        improvements: [],
      },
      {
        code: "6.5",
        text: "สมรรถนะบุคลากรสายสนับสนุนได้รับการกำหนดและประเมิน",
        score: 4,
        strengths: [
          "มีการกำหนดสมรรถนะบุคลากรสายสนับสนุน มีระบบประเมินสมรรถนะ และสนับสนุนให้เข้าร่วมอบรมเสริมทักษะ",
        ],
        improvements: [],
      },
      {
        code: "6.6",
        text: "บริการนักศึกษาได้รับการประเมิน เทียบเคียง และยกระดับ",
        score: 3,
        strengths: [
          "การให้บริการผู้เรียนด้านต่าง ๆ ได้รับการประเมิน",
        ],
        improvements: [
          "ควรเทียบเคียงกับคู่เทียบที่มีผลการดำเนินงานที่ดีกว่า เรียนรู้จากคู่เทียบ ถอดบทเรียน ปรับใช้กับหลักสูตรเพื่อปรับปรุงพัฒนาการให้บริการ",
        ],
      },
    ],
    relatedPage: "/student-services",
    relatedLabel: "ดูบริการนักศึกษา",
  },
  {
    id: 7,
    icon: Building2,
    title: "สิ่งอำนวยความสะดวกและโครงสร้างพื้นฐาน",
    titleEn: "Facilities and Infrastructure",
    overallScore: 4,
    color: "bg-indigo-50 text-indigo-700 border-indigo-200",
    iconColor: "bg-indigo-100 text-indigo-700",
    subcriteria: [
      {
        code: "7.1",
        text: "ทรัพยากรทางกายภาพ เครื่องมือ วัสดุ และ IT เพียงพอ",
        score: 4,
        strengths: [
          "ทรัพยากรทางกายภาพสำหรับการเรียนการสอน ได้แก่ วัสดุ อุปกรณ์ และ IT เพียงพอ พร้อมใช้",
        ],
        improvements: [],
      },
      {
        code: "7.2",
        text: "ห้องปฏิบัติการและเครื่องมือทันสมัย พร้อมใช้งาน",
        score: 4,
        strengths: [
          "ห้องปฏิบัติการและเครื่องมือต่าง ๆ ภายในห้องปฏิบัติการเพียงพอ พร้อมใช้",
        ],
        improvements: [],
      },
      {
        code: "7.3",
        text: "ห้องสมุดดิจิทัลทันสมัย สอดคล้องกับเทคโนโลยีสารสนเทศ",
        score: 4,
        strengths: [
          "ห้องสมุดดิจิทัล ฐานข้อมูลงานวิจัย ครอบคลุมความต้องการของผู้ใช้งาน พร้อมใช้ ทันสมัย",
        ],
        improvements: [],
      },
      {
        code: "7.4",
        text: "ระบบ IT ตอบสนองความต้องการของอาจารย์และนักศึกษา",
        score: 4,
        strengths: [
          "ระบบ IT ต่าง ๆ (ซอฟต์แวร์) ตอบสนองต่อความต้องการใช้งานของอาจารย์และผู้เรียน",
        ],
        improvements: [],
      },
      {
        code: "7.5",
        text: "โครงสร้างคอมพิวเตอร์และเครือข่ายเข้าถึงได้สูง",
        score: 4,
        strengths: [
          "มหาวิทยาลัยจัดให้มีคอมพิวเตอร์และเครือข่าย internet ที่พร้อมใช้งาน สนับสนุนการสอน วิจัย บริการ และบริหารจัดการ",
        ],
        improvements: [],
      },
      {
        code: "7.6",
        text: "มาตรฐานด้านสิ่งแวดล้อม สุขภาพ ความปลอดภัย และการเข้าถึงสำหรับผู้มีความต้องการพิเศษ",
        score: 4,
        strengths: [
          "มีการกำหนดมาตรฐานและปฏิบัติตามมาตรฐานด้านสิ่งแวดล้อม สุขภาพ และความปลอดภัย",
        ],
        improvements: [],
      },
      {
        code: "7.7",
        text: "สภาพแวดล้อมทางกายภาพ สังคม และจิตใจ เอื้อต่อการศึกษาและชีวิตความเป็นอยู่ที่ดี",
        score: 4,
        strengths: [
          "มหาวิทยาลัยจัดเตรียมสภาพแวดล้อมทางกายภาพ สังคม และจิตใจ ที่เอื้อต่อการศึกษาและชีวิตความเป็นอยู่ที่ดี",
        ],
        improvements: [],
      },
      {
        code: "7.8",
        text: "สมรรถนะบุคลากรสายสนับสนุนด้าน Facilities ได้รับการกำหนดและประเมิน",
        score: 4,
        strengths: [
          "มีการกำหนดสมรรถนะและประเมินสมรรถนะของบุคลากรสายสนับสนุนที่ทำงานเกี่ยวข้อง เพื่อให้มั่นใจได้ว่ามีความสามารถในการสนับสนุนอาจารย์และผู้เรียน",
        ],
        improvements: [],
      },
      {
        code: "7.9",
        text: "คุณภาพของสิ่งอำนวยความสะดวกได้รับการประเมินและยกระดับ",
        score: 4,
        strengths: [
          "คุณภาพของ Facilities ได้รับการประเมินและปรับปรุง มีการจัดหาครุภัณฑ์ใหม่เพิ่มเติม ปรับปรุงห้องปฏิบัติการ และแจ้งผลให้ผู้เรียนทราบ",
        ],
        improvements: [],
      },
    ],
    relatedPage: null,
    relatedLabel: null,
  },
  {
    id: 8,
    icon: TrendingUp,
    title: "ผลผลิตและผลลัพธ์",
    titleEn: "Output and Outcomes",
    overallScore: null,
    color: "bg-orange-50 text-orange-700 border-orange-200",
    iconColor: "bg-orange-100 text-orange-700",
    subcriteria: [
      {
        code: "8.1",
        text: "อัตราการสำเร็จการศึกษาและการออกกลางคัน",
        score: null,
        strengths: [],
        improvements: [],
      },
      {
        code: "8.2",
        text: "ภาวะการมีงานทำ การประกอบอาชีพอิสระ และการศึกษาต่อ",
        score: null,
        strengths: [],
        improvements: [],
      },
      {
        code: "8.3",
        text: "ผลงานวิจัยและผลงานสร้างสรรค์ของอาจารย์และนักศึกษา",
        score: null,
        strengths: [],
        improvements: [],
      },
      {
        code: "8.4",
        text: "ข้อมูลแสดงการบรรลุผลลัพธ์ของหลักสูตร",
        score: null,
        strengths: [],
        improvements: [],
      },
      {
        code: "8.5",
        text: "ความพึงพอใจของผู้มีส่วนได้ส่วนเสีย",
        score: null,
        strengths: [],
        improvements: [],
      },
    ],
    relatedPage: "/research",
    relatedLabel: "ดูผลงานวิจัย",
  },
];

const curriculumMapping = [
  { course: "ฟิสิกส์สำหรับวิทยาศาสตร์การแพทย์", code: "4161301", plos: [1, 0, 0, 0, 0, 0, 1, 0, 0] },
  { course: "เคมีสำหรับวิทยาศาสตร์การแพทย์", code: "4161202", plos: [1, 1, 0, 0, 0, 0, 1, 0, 0] },
  { course: "ชีววิทยาสำหรับวิทยาศาสตร์การแพทย์", code: "4161101", plos: [1, 1, 0, 0, 0, 0, 0, 0, 0] },
  { course: "ภูมิคุ้มกันวิทยา", code: "4162102", plos: [1, 1, 0, 0, 0, 0, 1, 1, 0] },
  { course: "จุลชีววิทยาทางการแพทย์และปรสิตวิทยา", code: "4162103", plos: [1, 1, 0, 0, 0, 0, 1, 1, 0] },
  { course: "เทคโนโลยี AI ทางการแพทย์", code: "4163404", plos: [0, 0, 0, 1, 1, 0, 1, 0, 0] },
  { course: "ชีวสารสนเทศพื้นฐาน", code: "4163402", plos: [0, 0, 0, 1, 1, 0, 1, 0, 0] },
  { course: "กฎหมายด้านสุขภาพ", code: "4162501", plos: [0, 0, 0, 0, 0, 1, 0, 0, 1] },
  { course: "หลักการสร้างธุรกิจสุขภาพ", code: "4163501", plos: [0, 0, 0, 0, 0, 1, 1, 0, 1] },
  { course: "ภาษาอังกฤษสำหรับวิทยาศาสตร์การแพทย์", code: "4162701", plos: [0, 0, 1, 0, 0, 0, 0, 0, 0] },
  { course: "ภาษาอังกฤษเพื่อการนำเสนอวิชาการ", code: "4163701", plos: [0, 0, 1, 0, 0, 0, 0, 0, 1] },
  { course: "สหกิจศึกษาฯ", code: "4164801", plos: [1, 1, 1, 1, 1, 1, 1, 1, 1] },
];

function getScoreBadgeStyle(score: number | null): string {
  if (score === null) return "bg-gray-100 text-gray-500 border-gray-300";
  if (score >= 4) return "bg-emerald-100 text-emerald-700 border-emerald-300";
  if (score === 3) return "bg-amber-100 text-amber-700 border-amber-300";
  if (score === 2) return "bg-orange-100 text-orange-700 border-orange-300";
  return "bg-red-100 text-red-700 border-red-300";
}

function getScoreLabel(score: number | null): string {
  if (score === null) return "N/A";
  return String(score);
}

function ScoreBadge({ score, size = "sm" }: { score: number | null; size?: "sm" | "lg" }) {
  const sizeClasses = size === "lg" ? "w-10 h-10 text-lg" : "w-7 h-7 text-xs";
  return (
    <span className={`inline-flex items-center justify-center rounded-full border font-bold ${sizeClasses} ${getScoreBadgeStyle(score)}`}>
      {getScoreLabel(score)}
    </span>
  );
}

function CriterionCard({ criterion }: { criterion: Criterion }) {
  const [open, setOpen] = useState(false);

  return (
    <div className={`rounded-xl border overflow-hidden ${criterion.color}`}>
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center gap-4 p-5 text-left hover:bg-white/50 transition-colors"
        aria-expanded={open}
      >
        <div className={`w-11 h-11 rounded-lg flex items-center justify-center flex-shrink-0 ${criterion.iconColor}`}>
          <criterion.icon className="w-5 h-5" />
        </div>
        <div className="flex-1 min-w-0">
          <div className="font-bold text-sm">
            เกณฑ์ {criterion.id}: {criterion.title}
          </div>
          <div className="text-xs opacity-70 mt-0.5">{criterion.titleEn}</div>
        </div>
        <ScoreBadge score={criterion.overallScore} size="lg" />
        <ChevronDown className={`w-5 h-5 flex-shrink-0 transition-transform ${open ? "rotate-180" : ""}`} />
      </button>

      {open && (
        <div className="border-t border-current/10 bg-white p-5 space-y-5">
          {criterion.id === 8 && (
            <div className="flex items-start gap-2 bg-gray-50 border border-gray-200 rounded-lg p-3 text-sm text-gray-600">
              <AlertTriangle className="w-4 h-4 text-gray-400 mt-0.5 flex-shrink-0" />
              <span>หลักสูตรใหม่ยังไม่มีผู้สำเร็จการศึกษา จึงยังไม่สามารถประเมินเกณฑ์นี้ได้ (N/A)</span>
            </div>
          )}

          <div>
            <h4 className="font-semibold text-foreground text-sm mb-3">เกณฑ์ย่อย (Sub-criteria)</h4>
            <div className="space-y-4">
              {criterion.subcriteria.map((sub) => (
                <div key={sub.code} className="border border-border/50 rounded-lg p-3">
                  <div className="flex items-start gap-2 mb-2">
                    <span className="flex-shrink-0 bg-primary/10 text-primary font-mono text-xs px-1.5 py-0.5 rounded mt-0.5">
                      {sub.code}
                    </span>
                    <span className="text-foreground/80 leading-relaxed text-sm flex-1">{sub.text}</span>
                    <ScoreBadge score={sub.score} />
                  </div>

                  {sub.strengths.length > 0 && (
                    <div className="mt-2 ml-8">
                      <div className="text-xs font-semibold text-emerald-700 mb-1">จุดแข็ง (Strengths)</div>
                      <div className="space-y-1">
                        {sub.strengths.map((s, i) => (
                          <div key={i} className="flex items-start gap-1.5 text-xs text-foreground/70">
                            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 mt-0.5 flex-shrink-0" />
                            <span className="leading-relaxed">{s}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {sub.improvements.length > 0 && (
                    <div className="mt-2 ml-8">
                      <div className="text-xs font-semibold text-amber-700 mb-1">ช่องว่างเพื่อการพัฒนา (Areas for Improvement)</div>
                      <div className="space-y-1">
                        {sub.improvements.map((imp, i) => (
                          <div key={i} className="flex items-start gap-1.5 text-xs text-foreground/70">
                            <AlertTriangle className="w-3.5 h-3.5 text-amber-500 mt-0.5 flex-shrink-0" />
                            <span className="leading-relaxed">{imp}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          {criterion.relatedPage && (
            <Link
              href={criterion.relatedPage}
              className="inline-flex items-center gap-1 text-sm text-primary font-medium hover:gap-2 transition-all"
            >
              {criterion.relatedLabel} <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          )}
        </div>
      )}
    </div>
  );
}

export default function QualityAssurancePage() {
  const [showMapping, setShowMapping] = useState(false);

  const summaryScores = aunQaCriteria.map((c) => ({
    criterion: `${c.id}. ${c.titleEn}`,
    score: c.overallScore,
  }));

  return (
    <>
      <PageHeader
        title="ประกันคุณภาพ"
        titleEn="Quality Assurance (AUN-QA)"
        subtitle="ผลการประเมินคุณภาพการศึกษาภายใน ตามเกณฑ์ AUN-QA Version 4.0 ระดับหลักสูตร ประจำปีการศึกษา 2567"
        breadcrumbs={[{ label: "หน้าหลัก", href: "/" }, { label: "ประกันคุณภาพ" }]}
      />

      <div className="container mx-auto px-4 py-12 max-w-5xl">
        <section className="mb-12">
          <div className="bg-gradient-to-br from-primary to-primary/90 rounded-2xl p-8 text-white">
            <div className="flex items-center gap-3 mb-4">
              <Award className="w-8 h-8 text-secondary" />
              <div>
                <h2 className="text-2xl font-bold">Overall Verdict: Adequate as Expected</h2>
                <p className="text-white/70 text-sm mt-1">ประเมินเมื่อวันที่ 5 กรกฎาคม พ.ศ. 2568</p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
              <div>
                <p className="text-white/80 text-sm leading-relaxed mb-4">
                  หลักสูตรวิทยาศาสตรบัณฑิต สาขาวิชาวิทยาศาสตร์การแพทย์
                  ผ่านการประเมินคุณภาพการศึกษาภายในตามเกณฑ์ AUN-QA Version 4.0
                  ระดับหลักสูตร ประจำปีการศึกษา 2567
                </p>
                <div className="bg-white/10 rounded-xl p-4 mb-4">
                  <div className="text-xs font-medium text-white/60 mb-2">องค์ประกอบที่ 1: การกำกับให้เป็นไปตามมาตรฐาน</div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-5 h-5 text-emerald-400" />
                    <span className="font-semibold text-sm">หลักสูตรได้มาตรฐาน (4 ข้อผ่านเกณฑ์)</span>
                  </div>
                  <div className="text-xs text-white/60 mt-1 ml-7">จำนวนอาจารย์, คุณสมบัติอาจารย์ผู้รับผิดชอบ, อาจารย์ประจำ, อาจารย์ผู้สอน</div>
                </div>
                <p className="text-white/60 text-xs">
                  อ้างอิง: Guide to AUN-QA Assessment at Programme Level, V.4, 2020
                </p>
              </div>
              <div className="grid grid-cols-2 gap-3">
                {[
                  { num: "8", label: "เกณฑ์หลัก", sub: "Criteria" },
                  { num: "9", label: "PLOs", sub: "Learning Outcomes" },
                  { num: "126", label: "หน่วยกิต", sub: "Credits" },
                  { num: "PDCA", label: "วงจรคุณภาพ", sub: "Improvement Cycle" },
                ].map((s) => (
                  <div key={s.label} className="bg-white/10 rounded-xl p-4 text-center">
                    <div className="text-2xl font-bold text-secondary">{s.num}</div>
                    <div className="text-xs font-medium mt-1">{s.label}</div>
                    <div className="text-xs text-white/50">{s.sub}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold text-primary mb-2">คณะกรรมการประเมิน</h2>
          <p className="text-muted-foreground text-sm mb-4">
            คณะกรรมการประเมินคุณภาพการศึกษาภายในระดับหลักสูตร
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {[
              { role: "ประธานกรรมการ", name: "รศ.ดร.คณิตา ตังคณานุรักษ์" },
              { role: "กรรมการ", name: "รศ.ดร.ธนัชสัณห์ พนไพบูลย์พิพัฒน์" },
              { role: "กรรมการ", name: "ดร.โสภณ ผู้มีจรรยา" },
              { role: "เลขานุการ", name: "ผศ.ดร.จิราภรณ์ พงษ์โสภา" },
            ].map((member) => (
              <div key={member.name} className="bg-white border border-border rounded-xl p-4">
                <div className="text-xs text-muted-foreground font-medium mb-1">{member.role}</div>
                <div className="text-sm font-semibold text-foreground">{member.name}</div>
              </div>
            ))}
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold text-primary mb-2">สรุปผลประเมินรายเกณฑ์ AUN-QA</h2>
          <p className="text-muted-foreground text-sm mb-4">
            ตารางที่ 2: ผลประเมินรายเกณฑ์และภาพรวม AUN-QA ตามเกณฑ์ AUN-QA Version 4.0
          </p>
          <div className="bg-white border border-border rounded-xl overflow-hidden">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-primary text-white">
                  <th className="text-left px-4 py-3 font-semibold">Criterion</th>
                  <th className="px-4 py-3 font-semibold text-center w-24">Score</th>
                </tr>
              </thead>
              <tbody>
                {summaryScores.map((row, i) => (
                  <tr key={row.criterion} className={`border-b border-border/50 ${i % 2 === 0 ? "bg-white" : "bg-muted/20"}`}>
                    <td className="px-4 py-3 text-foreground">{row.criterion}</td>
                    <td className="px-4 py-3 text-center">
                      <ScoreBadge score={row.score} size="lg" />
                    </td>
                  </tr>
                ))}
              </tbody>
              <tfoot>
                <tr className="bg-primary/5 border-t-2 border-primary/20">
                  <td className="px-4 py-3 font-bold text-primary">Overall Verdict</td>
                  <td className="px-4 py-3 text-center font-bold text-primary text-xs">Adequate as Expected</td>
                </tr>
              </tfoot>
            </table>
          </div>
          <div className="mt-3 flex flex-wrap gap-3 text-xs text-muted-foreground">
            <span className="flex items-center gap-1"><span className="w-3 h-3 rounded-full bg-emerald-100 border border-emerald-300 inline-block" /> 4+ Adequate as Expected</span>
            <span className="flex items-center gap-1"><span className="w-3 h-3 rounded-full bg-amber-100 border border-amber-300 inline-block" /> 3 Minor Improvement Needed</span>
            <span className="flex items-center gap-1"><span className="w-3 h-3 rounded-full bg-orange-100 border border-orange-300 inline-block" /> 2 Improvement Necessary</span>
            <span className="flex items-center gap-1"><span className="w-3 h-3 rounded-full bg-gray-100 border border-gray-300 inline-block" /> N/A</span>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold text-primary mb-2">เกณฑ์คุณภาพ AUN-QA 8 เกณฑ์</h2>
          <p className="text-muted-foreground text-sm mb-6">
            คลิกแต่ละเกณฑ์เพื่อดูคะแนนเกณฑ์ย่อย จุดแข็ง และช่องว่างเพื่อการพัฒนา
          </p>
          <div className="space-y-3">
            {aunQaCriteria.map((criterion) => (
              <CriterionCard key={criterion.id} criterion={criterion} />
            ))}
          </div>
        </section>

        <section className="mb-12">
          <button
            onClick={() => setShowMapping(!showMapping)}
            className="flex items-center gap-3 mb-6"
          >
            <h2 className="text-2xl font-bold text-primary">Curriculum Mapping (PLO-CLO)</h2>
            <ChevronDown className={`w-5 h-5 text-primary transition-transform ${showMapping ? "rotate-180" : ""}`} />
          </button>
          <p className="text-muted-foreground text-sm mb-4">
            ตัวอย่างการกระจายความรับผิดชอบของ PLOs ไปยังรายวิชาต่าง ๆ ในหลักสูตร
          </p>
          {showMapping && (
            <div className="bg-white border border-border rounded-xl overflow-hidden overflow-x-auto">
              <table className="w-full text-xs">
                <thead>
                  <tr className="bg-primary text-white">
                    <th className="text-left px-3 py-2.5 font-semibold min-w-[180px] sticky left-0 bg-primary z-10">รายวิชา</th>
                    <th className="px-2 py-2.5 font-semibold text-center">รหัส</th>
                    {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((n) => (
                      <th key={n} className="px-2 py-2.5 font-semibold text-center min-w-[40px]">
                        PLO{n}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {curriculumMapping.map((row, i) => (
                    <tr key={row.code} className={`border-b border-border/50 ${i % 2 === 0 ? "bg-white" : "bg-muted/20"}`}>
                      <td className="px-3 py-2 font-medium text-foreground sticky left-0 bg-inherit z-10">{row.course}</td>
                      <td className="px-2 py-2 text-center text-muted-foreground font-mono">{row.code}</td>
                      {row.plos.map((v, j) => (
                        <td key={j} className="px-2 py-2 text-center">
                          {v ? (
                            <span className="inline-block w-5 h-5 bg-primary/20 text-primary rounded-full leading-5 font-bold">
                              ●
                            </span>
                          ) : (
                            <span className="text-muted-foreground/30">-</span>
                          )}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold text-primary mb-6">วงจรคุณภาพ PDCA</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              {
                step: "Plan",
                label: "วางแผน",
                color: "bg-blue-50 border-blue-200",
                items: ["กำหนด PLOs จากผู้มีส่วนได้ส่วนเสีย", "ออกแบบ Curriculum Mapping", "วางแผนกิจกรรมการเรียนรู้"],
              },
              {
                step: "Do",
                label: "ดำเนินงาน",
                color: "bg-emerald-50 border-emerald-200",
                items: ["จัดการเรียนการสอนตามแผน", "ประเมินผลตาม CLOs", "สหกิจศึกษา/ฝึกปฏิบัติ"],
              },
              {
                step: "Check",
                label: "ตรวจสอบ",
                color: "bg-amber-50 border-amber-200",
                items: ["ทวนสอบผลสัมฤทธิ์ CLOs/PLOs", "สำรวจความพึงพอใจ", "ติดตามภาวะการมีงานทำ"],
              },
              {
                step: "Act",
                label: "ปรับปรุง",
                color: "bg-rose-50 border-rose-200",
                items: ["ปรับปรุงรายวิชาจากผลทวนสอบ", "พัฒนาวิธีการสอน", "ทบทวนหลักสูตรตามรอบ"],
              },
            ].map((phase) => (
              <div key={phase.step} className={`rounded-xl border p-5 ${phase.color}`}>
                <div className="text-2xl font-bold text-primary mb-1">{phase.step}</div>
                <div className="text-sm font-medium text-foreground mb-3">{phase.label}</div>
                <ul className="space-y-1.5">
                  {phase.items.map((item) => (
                    <li key={item} className="text-xs text-foreground/70 flex items-start gap-1.5">
                      <span className="mt-1 w-1.5 h-1.5 rounded-full bg-primary/40 flex-shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        <section className="bg-muted/40 rounded-2xl p-8">
          <h2 className="text-xl font-bold text-primary mb-4">เอกสารอ้างอิง</h2>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li>1. ASEAN University Network Quality Assurance: Guide to AUN-QA Assessment at Programme Level, V.4, 2020</li>
            <li>2. กฎกระทรวงมาตรฐานหลักสูตรการศึกษาระดับอุดมศึกษา พ.ศ. 2565</li>
            <li>3. กฎกระทรวงมาตรฐานคุณวุฒิระดับอุดมศึกษา พ.ศ. 2565</li>
            <li>4. กฎกระทรวงการประกันคุณภาพการศึกษา พ.ศ. 2561</li>
            <li>5. มคอ.2 หลักสูตรวิทยาศาสตรบัณฑิต สาขาวิชาวิทยาศาสตร์การแพทย์ พ.ศ. 2567</li>
            <li>6. ประกาศ กมอ. เรื่อง เกณฑ์มาตรฐานหลักสูตรระดับปริญญาตรี</li>
            <li>7. รายงานผลการประเมินคุณภาพการศึกษาภายใน ระดับหลักสูตร ตามเกณฑ์ AUN-QA ประจำปีการศึกษา 2567</li>
          </ul>
        </section>
      </div>
    </>
  );
}
