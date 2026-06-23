import { Badge } from "@/components/ui/badge";
import { Info, Microscope, Shield, FlaskConical, FileSearch, Scale, Rocket, Sparkles, Brain } from "lucide-react";
import { useState } from "react";

interface MethodologyInfoProps {
  phase: number;
  className?: string;
}

const phaseMethodologies: Record<number, {
  title: string;
  icon: any;
  color: string;
  bgColor: string;
  evidenceLevel: string;
  methodology: string[];
  industrialStandard: string;
  keyMetrics: string[];
  outputFormat: string;
}> = {
  1: {
    title: "Market & Target Analysis",
    icon: Sparkles,
    color: "text-purple-500",
    bgColor: "bg-purple-500/10",
    evidenceLevel: "Preliminary",
    methodology: [
      "AI-driven Market Gap Analysis",
      "Competitor Landscape Mapping",
      "Target Population Profiling",
      "Bioactive Compound Identification from TCMSP/PubChem",
    ],
    industrialStandard: "ใช้ AI ค้นหา Research Gap และ Market Opportunity จากฐานข้อมูล PubChem, TCMSP, BATMAN-TCM",
    keyMetrics: ["Market Size", "Target Demographics", "Compound Candidates", "Competitive Advantage"],
    outputFormat: "Product Brief + Compound Shortlist",
  },
  2: {
    title: "In Silico Screening & Discovery",
    icon: Brain,
    color: "text-emerald-500",
    bgColor: "bg-emerald-500/10",
    evidenceLevel: "In Silico Level 1-2",
    methodology: [
      "Virtual Screening (PubChem + SwissTargetPrediction)",
      "Molecular Docking (AutoDock Vina + AlphaFold)",
      "Network Pharmacology (STRING + Cytoscape)",
      "GO/KEGG Enrichment Analysis (DAVID/ShinyGO)",
      "PPI Network Construction & Hub Gene Identification",
    ],
    industrialStandard: "Binding Affinity < -7.0 kcal/mol = Strong binding, ADMET pass rate > 70%",
    keyMetrics: ["Binding Affinity (kcal/mol)", "Target Proteins", "Hub Genes", "Enriched Pathways"],
    outputFormat: "Compound-Target-Pathway Network Map",
  },
  3: {
    title: "ADMET & Safety Prediction",
    icon: Shield,
    color: "text-amber-500",
    bgColor: "bg-amber-500/10",
    evidenceLevel: "In Silico Level 1",
    methodology: [
      "ADMET Prediction (SwissADME + pkCSM + ADMETsar)",
      "Toxicity Prediction (ProTox-3.0)",
      "Lipinski's Rule of Five Filtering",
      "QSAR Modeling for Safety Assessment",
      "Drug-likeness Scoring",
    ],
    industrialStandard: "ผ่าน Lipinski's Rule of Five, LD50 > 2000 mg/kg (Class IV+), ไม่มี AMES Toxicity",
    keyMetrics: ["LD50 (mg/kg)", "Lipinski Violations", "AMES Toxicity", "hERG Inhibition", "Oral Bioavailability"],
    outputFormat: "Safety Profile Report + ADMET Dashboard",
  },
  4: {
    title: "In Silico Formulation Optimization",
    icon: FlaskConical,
    color: "text-blue-500",
    bgColor: "bg-blue-500/10",
    evidenceLevel: "In Silico Level 1-2",
    methodology: [
      "Bioavailability Enhancement Prediction",
      "Compound-Compound Interaction Analysis",
      "Optimal Dosage Calculation from Literature",
      "Delivery System Recommendation (Nano, Liposome, etc.)",
      "Stability Prediction",
    ],
    industrialStandard: "Oral Bioavailability > 30%, ไม่มี Severe Drug-Drug Interactions",
    keyMetrics: ["Bioavailability Score", "Interaction Risk", "Optimal Dose Range", "Delivery Method"],
    outputFormat: "Optimized Formula + Dosage Protocol",
  },
  5: {
    title: "Evidence Substantiation",
    icon: FileSearch,
    color: "text-violet-500",
    bgColor: "bg-violet-500/10",
    evidenceLevel: "In Silico Level 3-4",
    methodology: [
      "AI-assisted Systematic Literature Review (Elicit + Consensus)",
      "Digital Twin Simulation (Virtual Patient Population)",
      "Meta-analysis of Existing Clinical Data",
      "Real-World Evidence (RWE) from EHR/Claims Data",
      "Evidence Strength Classification (GRADE System)",
    ],
    industrialStandard: "อย่างน้อย 5 RCTs สนับสนุน, GRADE Level: Moderate-High",
    keyMetrics: ["Supporting Studies", "Evidence Grade", "Virtual Patient Response Rate", "Effect Size"],
    outputFormat: "Evidence Dossier + Digital Twin Report",
  },
  6: {
    title: "Multi-Jurisdiction Regulatory Analysis",
    icon: Scale,
    color: "text-rose-500",
    bgColor: "bg-rose-500/10",
    evidenceLevel: "Regulatory",
    methodology: [
      "Thai FDA (อย.) Classification & Requirements",
      "US FDA DSHEA/GRAS Status Check",
      "EFSA Novel Food Assessment",
      "Codex Alimentarius Standards",
      "Health Claims Classification (Structure/Function vs Disease)",
    ],
    industrialStandard: "ผ่านเกณฑ์ อย. ประเทศไทย + GRAS Status สำหรับตลาดสากล",
    keyMetrics: ["Compound Classification", "Required Documents", "Approval Timeline", "Allowed Claims"],
    outputFormat: "Regulatory Compliance Report + Submission Checklist",
  },
  7: {
    title: "Launch & Publication Strategy",
    icon: Rocket,
    color: "text-emerald-500",
    bgColor: "bg-emerald-500/10",
    evidenceLevel: "Commercial",
    methodology: [
      "Product Launch Strategy & Marketing Plan",
      "Q1 Journal Publication Preparation",
      "Patent Filing Assessment",
      "Manufacturing Partner Selection",
      "Post-Launch Monitoring Plan",
    ],
    industrialStandard: "พร้อมตีพิมพ์ Q1 Journal + ขึ้นทะเบียน อย. + เริ่มผลิตเชิงพาณิชย์",
    keyMetrics: ["Publication Readiness", "Registration Status", "Manufacturing Readiness", "Market Entry Plan"],
    outputFormat: "Launch Package + Manuscript Draft",
  },
};

export default function MethodologyInfo({ phase, className = "" }: MethodologyInfoProps) {
  const [expanded, setExpanded] = useState(false);
  const info = phaseMethodologies[phase];
  
  if (!info) return null;
  
  const PhaseIcon = info.icon;

  return (
    <div className={`rounded-lg border border-border/50 overflow-hidden ${className}`}>
      <button
        onClick={() => setExpanded(!expanded)}
        className="w-full flex items-center gap-3 p-3 hover:bg-muted/30 transition-colors"
      >
        <div className={`p-1.5 rounded-md ${info.bgColor}`}>
          <Info className={`h-3.5 w-3.5 ${info.color}`} />
        </div>
        <div className="flex-1 text-left">
          <p className="text-xs font-semibold">Industrial Methodology: {info.title}</p>
          <p className="text-[10px] text-muted-foreground">Evidence Level: {info.evidenceLevel}</p>
        </div>
        <Badge variant="outline" className="text-[10px]">{expanded ? "ซ่อน" : "ดูรายละเอียด"}</Badge>
      </button>
      
      {expanded && (
        <div className="px-3 pb-3 space-y-3 border-t border-border/50 pt-3">
          {/* Methodology Steps */}
          <div>
            <h5 className="text-[10px] font-semibold text-muted-foreground uppercase tracking-wider mb-1.5">ระเบียบวิธี</h5>
            <ul className="space-y-1">
              {info.methodology.map((m, i) => (
                <li key={i} className="text-xs flex items-start gap-2">
                  <span className="text-primary font-bold mt-0.5">{i + 1}.</span>
                  <span>{m}</span>
                </li>
              ))}
            </ul>
          </div>
          
          {/* Industrial Standard */}
          <div className="bg-amber-500/5 border border-amber-500/20 rounded-md p-2.5">
            <h5 className="text-[10px] font-semibold text-amber-600 mb-1">มาตรฐานอุตสาหกรรม</h5>
            <p className="text-[11px]">{info.industrialStandard}</p>
          </div>
          
          {/* Key Metrics */}
          <div>
            <h5 className="text-[10px] font-semibold text-muted-foreground uppercase tracking-wider mb-1.5">ตัวชี้วัดหลัก</h5>
            <div className="flex flex-wrap gap-1.5">
              {info.keyMetrics.map((metric) => (
                <span key={metric} className="text-[10px] px-2 py-0.5 rounded-full bg-primary/10 text-primary">
                  {metric}
                </span>
              ))}
            </div>
          </div>
          
          {/* Output Format */}
          <div className="flex items-center gap-2">
            <span className="text-[10px] font-semibold text-muted-foreground">ผลลัพธ์:</span>
            <Badge variant="secondary" className="text-[10px]">{info.outputFormat}</Badge>
          </div>
        </div>
      )}
    </div>
  );
}
