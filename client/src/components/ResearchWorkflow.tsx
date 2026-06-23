import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import {
  BookOpen,
  Search,
  FileText,
  PenTool,
  CheckCircle2,
  Circle,
  ExternalLink,
  Sparkles,
  Clock,
  Target,
  AlertTriangle,
  Info,
} from "lucide-react";
import { useState } from "react";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";

interface WorkflowPhase {
  id: number;
  title: string;
  titleTh: string;
  timeline: string;
  description: string;
  aiTools: { name: string; role: string; url: string; tier: string }[];
  outputs: string[];
  tips: string[];
}

const workflowPhases: WorkflowPhase[] = [
  {
    id: 1,
    title: "Research Landscaping & Gap Discovery",
    titleTh: "สำรวจภูมิทัศน์งานวิจัยและค้นหา Research Gap",
    timeline: "สัปดาห์ที่ 1-2",
    description: "ใช้ AI ค้นหาแนวโน้มงานวิจัย ระบุ Research Gap และกำหนดคำถามวิจัย",
    aiTools: [
      { name: "Perplexity Pro", role: "ค้นหาแนวโน้มวิจัยพร้อม Citations", url: "https://perplexity.ai", tier: "Priority 1" },
      { name: "Elicit", role: "ค้นหางานวิจัยอย่างเป็นระบบ", url: "https://elicit.com", tier: "Priority 1" },
      { name: "Consensus AI", role: "ค้นหา Research Gap", url: "https://consensus.app", tier: "Priority 4" },
      { name: "Connected Papers", role: "แผนผังการอ้างอิง", url: "https://connectedpapers.com", tier: "Free" },
      { name: "ResearchRabbit", role: "ค้นพบงานวิจัยที่เกี่ยวข้อง", url: "https://researchrabbit.ai", tier: "Free" },
    ],
    outputs: ["Research Question ที่ชัดเจน", "Gap Analysis Report", "Keyword Map", "Preliminary Bibliography"],
    tips: ["ใช้ Perplexity Pro สำหรับ Broad Search ก่อน แล้วค่อยใช้ Elicit สำหรับ Deep Dive", "ใช้ Connected Papers เพื่อดูภาพรวมของ Citation Network"],
  },
  {
    id: 2,
    title: "Systematic Literature Review",
    titleTh: "ทบทวนวรรณกรรมอย่างเป็นระบบ",
    timeline: "สัปดาห์ที่ 2-4",
    description: "ใช้ AI ช่วยคัดกรอง จัดหมวดหมู่ และสังเคราะห์งานวิจัยที่เกี่ยวข้อง",
    aiTools: [
      { name: "Elicit", role: "คัดกรองงานวิจัย (ลดเวลา 80%)", url: "https://elicit.com", tier: "Priority 1" },
      { name: "SciSpace", role: "อ่าน PDF เชิงลึก", url: "https://typeset.io", tier: "Priority 3" },
      { name: "scite.ai", role: "ตรวจสอบคุณภาพการอ้างอิง", url: "https://scite.ai", tier: "Priority 3" },
      { name: "Consensus AI", role: "สังเคราะห์หลักฐาน", url: "https://consensus.app", tier: "Priority 4" },
    ],
    outputs: ["PRISMA Flow Diagram", "Evidence Table", "Thematic Analysis", "Literature Matrix"],
    tips: ["ใช้ Elicit สำหรับ Screening Phase เพื่อลดเวลาลง 80%", "ใช้ scite.ai ตรวจสอบว่า Citation สนับสนุนหรือขัดแย้ง"],
  },
  {
    id: 3,
    title: "Research Conceptualization & Framework",
    titleTh: "กำหนดกรอบแนวคิดและระเบียบวิธีวิจัย",
    timeline: "สัปดาห์ที่ 3-5",
    description: "พัฒนากรอบแนวคิด ออกแบบระเบียบวิธี และวางแผนการวิเคราะห์",
    aiTools: [
      { name: "Claude", role: "พัฒนากรอบแนวคิดและเขียนเชิงวิชาการ", url: "https://claude.ai", tier: "Priority 3" },
      { name: "ChatGPT", role: "ออกแบบ Methodology และ Code", url: "https://chat.openai.com", tier: "Priority 3" },
      { name: "Perplexity Pro", role: "ค้นหา Best Practices", url: "https://perplexity.ai", tier: "Priority 1" },
    ],
    outputs: ["Conceptual Framework", "Research Methodology", "Analysis Plan", "Variable Definitions"],
    tips: ["ใช้ Claude สำหรับ Long-form Academic Writing", "ใช้ ChatGPT สำหรับ Statistical Analysis Plan"],
  },
  {
    id: 4,
    title: "Data Collection, Analysis & Manuscript Drafting",
    titleTh: "เก็บข้อมูล วิเคราะห์ และร่างบทความ",
    timeline: "สัปดาห์ที่ 5-10",
    description: "รวบรวมข้อมูล In Silico, วิเคราะห์ผล และร่างบทความตามโครงสร้าง 5 บท",
    aiTools: [
      { name: "ChatGPT (Code Interpreter)", role: "วิเคราะห์ข้อมูลและสร้าง Visualization", url: "https://chat.openai.com", tier: "Priority 3" },
      { name: "Claude", role: "ร่างบทความเชิงวิชาการ", url: "https://claude.ai", tier: "Priority 3" },
      { name: "Perplexity Pro", role: "ตรวจสอบข้อเท็จจริง", url: "https://perplexity.ai", tier: "Priority 1" },
    ],
    outputs: ["Draft Manuscript (5 Chapters)", "Statistical Analysis Results", "Figures & Tables", "Supplementary Materials"],
    tips: ["ใช้ ChatGPT Code Interpreter สำหรับ Data Visualization", "ใช้ Claude สำหรับ Discussion Section"],
  },
  {
    id: 5,
    title: "Quality Assurance & Academic Polishing",
    titleTh: "ตรวจสอบคุณภาพและขัดเกลาบทความ",
    timeline: "สัปดาห์ที่ 10-12",
    description: "ตรวจสอบคุณภาพภาษา ความถูกต้องของ References และเตรียมบทความให้พร้อมส่ง",
    aiTools: [
      { name: "Paperpal", role: "ตรวจสอบภาษาวิชาการและ Q1 Submission Check", url: "https://paperpal.com", tier: "Priority 2" },
      { name: "scite.ai", role: "ตรวจสอบ Citations ทั้งหมด", url: "https://scite.ai", tier: "Priority 3" },
      { name: "Claude", role: "ขัดเกลาภาษาและตรวจสอบ Logic", url: "https://claude.ai", tier: "Priority 3" },
    ],
    outputs: ["Polished Manuscript", "Reference Verification Report", "Language Quality Report", "Submission Checklist"],
    tips: ["ใช้ Paperpal Word Add-in สำหรับ Real-time Editing", "ตรวจสอบ References ทุกตัวที่ AI สร้าง เพราะ LLMs อาจ Hallucinate Citations"],
  },
  {
    id: 6,
    title: "Journal Selection, Submission & Revision",
    titleTh: "เลือกวารสาร ส่งบทความ และแก้ไข",
    timeline: "สัปดาห์ที่ 12-16+",
    description: "เลือกวารสาร Q1 ที่เหมาะสม เตรียมเอกสารส่ง และจัดการ Revision",
    aiTools: [
      { name: "Paperpal", role: "เลือกวารสารและตรวจสอบ Submission Format", url: "https://paperpal.com", tier: "Priority 2" },
      { name: "Claude", role: "เขียน Cover Letter และ Response to Reviewers", url: "https://claude.ai", tier: "Priority 3" },
      { name: "Perplexity Pro", role: "ค้นหา Journal Impact Factor", url: "https://perplexity.ai", tier: "Priority 1" },
    ],
    outputs: ["Journal Selection Report", "Cover Letter", "Formatted Manuscript", "Response to Reviewers"],
    tips: ["ใช้ Paperpal Journal Finder สำหรับเลือกวารสาร", "ระบุการใช้ AI ใน Methods หรือ Acknowledgments ตาม ICMJE Guidelines"],
  },
];

const ethicsGuidelines = [
  { rule: "ห้ามใช้ AI Humanizers (เช่น Humbot.ai) สำหรับ Academic Submission — ถือเป็น Academic Misconduct", severity: "critical" },
  { rule: "AI ไม่ควรเป็นผู้แต่ง — ใช้เป็น Tool เท่านั้น ผู้วิจัยต้องรับผิดชอบเนื้อหาทั้งหมด", severity: "critical" },
  { rule: "ตรวจสอบ References ทุกตัวที่ AI สร้าง เพราะ LLMs อาจ Hallucinate Citations", severity: "warning" },
  { rule: "ระบุการใช้ AI ในบทความตาม Journal Policy (ส่วนใหญ่ของ Q1 Journals ปี 2025-2026)", severity: "warning" },
];

export default function ResearchWorkflow() {
  const [expandedPhase, setExpandedPhase] = useState<number | null>(1);

  return (
    <div className="space-y-6">
      {/* Header Card */}
      <Card>
        <CardHeader>
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg bg-amber-500/10">
              <BookOpen className="h-5 w-5 text-amber-500" />
            </div>
            <div>
              <CardTitle className="flex items-center gap-2">
                Research Workflow สู่ Q1 Publication
                <Badge variant="outline" className="text-xs">16 สัปดาห์</Badge>
              </CardTitle>
              <CardDescription>
                ขั้นตอนการเตรียมบทความวิจัยสำหรับตีพิมพ์ในวารสาร Q1 ด้วย AI Tools
              </CardDescription>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="bg-amber-500/5 border border-amber-500/20 rounded-lg p-4 mb-4">
            <h4 className="text-sm font-semibold flex items-center gap-2 mb-2">
              <Sparkles className="h-4 w-4 text-amber-500" />
              Core AI Stack สำหรับ Q1 Publication
            </h4>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              {[
                { name: "Perplexity Pro", cost: "$20/mo", role: "Research + Citations" },
                { name: "Paperpal", cost: "$12-19/mo", role: "Academic Editing" },
                { name: "Claude/ChatGPT", cost: "$20/mo", role: "Writing + Analysis" },
                { name: "Elicit + Consensus", cost: "$12+$10/mo", role: "Systematic Review" },
              ].map((tool) => (
                <div key={tool.name} className="p-3 rounded-lg bg-background border border-border/50">
                  <p className="text-xs font-semibold">{tool.name}</p>
                  <p className="text-[10px] text-muted-foreground">{tool.role}</p>
                  <p className="text-[10px] text-amber-600 font-medium mt-1">{tool.cost}</p>
                </div>
              ))}
            </div>
            <p className="text-xs text-muted-foreground mt-3">
              เครื่องมือฟรีที่ควรใช้ควบคู่: ResearchRabbit, Connected Papers, Felo AI
            </p>
          </div>
        </CardContent>
      </Card>

      {/* Workflow Phases */}
      <div className="space-y-3">
        {workflowPhases.map((phase) => {
          const isExpanded = expandedPhase === phase.id;
          
          return (
            <Card key={phase.id} className={isExpanded ? "border-primary/30" : ""}>
              <CardHeader
                className="cursor-pointer hover:bg-muted/30 transition-colors"
                onClick={() => setExpandedPhase(isExpanded ? null : phase.id)}
              >
                <div className="flex items-center gap-4">
                  <div className="flex items-center justify-center w-10 h-10 rounded-full bg-primary/10 text-primary font-bold text-sm shrink-0">
                    {phase.id}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <CardTitle className="text-base">{phase.title}</CardTitle>
                      <Badge variant="outline" className="text-[10px]">
                        <Clock className="h-3 w-3 mr-1" />
                        {phase.timeline}
                      </Badge>
                    </div>
                    <CardDescription className="text-xs mt-1">{phase.titleTh}</CardDescription>
                  </div>
                </div>
              </CardHeader>
              
              {isExpanded && (
                <CardContent className="pt-0 space-y-4">
                  <p className="text-sm text-muted-foreground">{phase.description}</p>
                  
                  {/* AI Tools */}
                  <div>
                    <h4 className="text-xs font-semibold mb-2 flex items-center gap-1">
                      <Sparkles className="h-3 w-3" />
                      AI Tools ที่แนะนำ
                    </h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                      {phase.aiTools.map((tool) => (
                        <a
                          key={tool.name}
                          href={tool.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center gap-3 p-2.5 rounded-lg border border-border/50 hover:border-primary/50 transition-all group"
                        >
                          <div className="flex-1 min-w-0">
                            <p className="text-xs font-medium group-hover:text-primary transition-colors">{tool.name}</p>
                            <p className="text-[10px] text-muted-foreground">{tool.role}</p>
                          </div>
                          <Badge variant="secondary" className="text-[10px] shrink-0">{tool.tier}</Badge>
                          <ExternalLink className="h-3 w-3 text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity shrink-0" />
                        </a>
                      ))}
                    </div>
                  </div>
                  
                  {/* Outputs */}
                  <div>
                    <h4 className="text-xs font-semibold mb-2 flex items-center gap-1">
                      <Target className="h-3 w-3" />
                      ผลลัพธ์ที่คาดหวัง
                    </h4>
                    <div className="flex flex-wrap gap-1.5">
                      {phase.outputs.map((output) => (
                        <span key={output} className="text-[10px] px-2 py-1 rounded-full bg-emerald-500/10 text-emerald-600">
                          {output}
                        </span>
                      ))}
                    </div>
                  </div>
                  
                  {/* Tips */}
                  <div className="bg-muted/30 rounded-lg p-3">
                    <h4 className="text-xs font-semibold mb-2 flex items-center gap-1">
                      <Info className="h-3 w-3" />
                      เคล็ดลับ
                    </h4>
                    <ul className="space-y-1">
                      {phase.tips.map((tip, i) => (
                        <li key={i} className="text-[11px] text-muted-foreground flex items-start gap-2">
                          <span className="text-primary mt-0.5">•</span>
                          {tip}
                        </li>
                      ))}
                    </ul>
                  </div>
                </CardContent>
              )}
            </Card>
          );
        })}
      </div>

      {/* Ethics Guidelines */}
      <Card className="border-rose-500/30">
        <CardHeader>
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg bg-rose-500/10">
              <AlertTriangle className="h-5 w-5 text-rose-500" />
            </div>
            <div>
              <CardTitle className="text-base">จริยธรรมการใช้ AI ในงานวิจัย</CardTitle>
              <CardDescription className="text-xs">
                ตาม ICMJE Guidelines และ WAME 2025 Standards
              </CardDescription>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {ethicsGuidelines.map((guideline, i) => (
              <div
                key={i}
                className={`flex items-start gap-3 p-3 rounded-lg ${
                  guideline.severity === "critical"
                    ? "bg-rose-500/5 border border-rose-500/20"
                    : "bg-amber-500/5 border border-amber-500/20"
                }`}
              >
                <AlertTriangle className={`h-4 w-4 mt-0.5 shrink-0 ${
                  guideline.severity === "critical" ? "text-rose-500" : "text-amber-500"
                }`} />
                <p className="text-xs">{guideline.rule}</p>
              </div>
            ))}
          </div>
          
          <div className="mt-4 p-3 rounded-lg bg-emerald-500/5 border border-emerald-500/20">
            <h4 className="text-xs font-semibold mb-1 text-emerald-600">ตัวอย่างการเปิดเผยที่ Q1 Journals ยอมรับ:</h4>
            <p className="text-[11px] text-muted-foreground italic">
              "AI-assisted tools (Elicit, Paperpal) were used to support literature screening and language editing. 
              All scientific content, interpretation, and intellectual contributions are solely those of the authors."
            </p>
          </div>
        </CardContent>
      </Card>

      {/* 5-Chapter Structure */}
      <Card>
        <CardHeader>
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg bg-blue-500/10">
              <FileText className="h-5 w-5 text-blue-500" />
            </div>
            <div>
              <CardTitle className="text-base">โครงสร้างรายงานวิจัย 5 บท</CardTitle>
              <CardDescription className="text-xs">
                โครงสร้างมาตรฐานสำหรับบทความวิจัย Q1
              </CardDescription>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {[
              { ch: 1, title: "Introduction", titleTh: "บทนำ", content: "Background, Problem Statement, Objectives, Scope", tools: "Claude + Perplexity + Consensus" },
              { ch: 2, title: "Literature Review", titleTh: "ทบทวนวรรณกรรม", content: "Conceptual Framework, Related Studies, Research Gap", tools: "Elicit + SciSpace + scite.ai" },
              { ch: 3, title: "Methodology", titleTh: "ระเบียบวิธีวิจัย", content: "Research Design, In Silico Methods, Analysis Tools", tools: "ChatGPT + Claude + Gemini" },
              { ch: 4, title: "Results & Analysis", titleTh: "ผลการวิจัยและการวิเคราะห์", content: "Data Presentation, Statistical Analysis, Findings", tools: "ChatGPT (Code Interpreter) + Gemini" },
              { ch: 5, title: "Discussion & Conclusion", titleTh: "อภิปรายและสรุป", content: "Interpretation, Implications, Limitations, Future Work", tools: "Claude + Perplexity" },
            ].map((chapter) => (
              <div key={chapter.ch} className="flex items-start gap-3 p-3 rounded-lg border border-border/50">
                <div className="flex items-center justify-center w-8 h-8 rounded-full bg-blue-500/10 text-blue-500 font-bold text-xs shrink-0">
                  {chapter.ch}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-semibold">{chapter.title} <span className="text-muted-foreground font-normal">({chapter.titleTh})</span></p>
                  <p className="text-xs text-muted-foreground">{chapter.content}</p>
                  <p className="text-[10px] text-primary mt-1">AI Tools: {chapter.tools}</p>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
