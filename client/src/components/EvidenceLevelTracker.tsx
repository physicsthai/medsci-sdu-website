import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Shield, Microscope, Network, Cpu, BarChart3, CheckCircle2, Circle, Info } from "lucide-react";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";

interface EvidenceLevelProps {
  phaseData?: {
    aiScreening?: any;
    safetyAssessment?: any;
    optimization?: any;
    substantiation?: any;
    regulatoryCheck?: any;
  };
}

const evidenceLevels = [
  {
    level: 1,
    name: "In Silico Level 1",
    subtitle: "Molecular Docking & ADMET",
    description: "การทำนายด้วย Molecular Docking, ADMET Prediction, และ Lipinski's Rule of Five",
    reliability: "ปานกลาง (Moderate)",
    use: "คัดกรอง Lead Compounds เบื้องต้น",
    icon: Microscope,
    color: "text-blue-500",
    bgColor: "bg-blue-500/10",
    borderColor: "border-blue-500/30",
    methods: ["Molecular Docking (AutoDock Vina)", "ADMET Prediction (SwissADME, pkCSM)", "Lipinski's Rule of Five", "QSAR Modeling"],
    checkFields: ["molecularDockingResults", "qsarResults"],
  },
  {
    level: 2,
    name: "In Silico Level 2",
    subtitle: "Network Pharmacology + MD Simulation",
    description: "Network Pharmacology Analysis, GO/KEGG Enrichment, PPI Network, และ Molecular Dynamics",
    reliability: "ปานกลาง-สูง (Moderate-High)",
    use: "อธิบาย Mechanism of Action",
    icon: Network,
    color: "text-emerald-500",
    bgColor: "bg-emerald-500/10",
    borderColor: "border-emerald-500/30",
    methods: ["Network Pharmacology (STRING, Cytoscape)", "GO/KEGG Enrichment Analysis", "PPI Network Analysis", "Molecular Dynamics Simulation"],
    checkFields: ["networkPharmacologyResults", "synergisticEffects"],
  },
  {
    level: 3,
    name: "In Silico Level 3",
    subtitle: "Digital Twins & Virtual Clinical Trials",
    description: "จำลองผลในประชากรเสมือนด้วย Digital Twins, Synthetic Control Arms, และ In Silico Clinical Trials",
    reliability: "สูง (High)",
    use: "จำลองผลทางคลินิก",
    icon: Cpu,
    color: "text-violet-500",
    bgColor: "bg-violet-500/10",
    borderColor: "border-violet-500/30",
    methods: ["Digital Twin Simulation", "Virtual Patient Population", "Synthetic Control Arms", "In Silico Clinical Trials"],
    checkFields: ["digitalTwinResults", "virtualPatientOutcomes"],
  },
  {
    level: 4,
    name: "In Silico Level 4",
    subtitle: "RWE + AI Analytics",
    description: "Real-World Evidence จาก EHR/Claims Data, AI-driven Analytics, และ Meta-analysis",
    reliability: "สูง (High)",
    use: "สนับสนุนการขึ้นทะเบียน",
    icon: BarChart3,
    color: "text-amber-500",
    bgColor: "bg-amber-500/10",
    borderColor: "border-amber-500/30",
    methods: ["Real-World Evidence (RWE)", "AI-driven Meta-analysis", "Literature-based Evidence Synthesis", "Regulatory Documentation"],
    checkFields: ["literatureReferences", "claimsSupported"],
  },
];

export default function EvidenceLevelTracker({ phaseData }: EvidenceLevelProps) {
  const getEvidenceStatus = (level: typeof evidenceLevels[0]) => {
    if (!phaseData) return false;
    
    const allData = {
      ...phaseData.aiScreening,
      ...phaseData.safetyAssessment,
      ...phaseData.optimization,
      ...phaseData.substantiation,
      ...phaseData.regulatoryCheck,
    };
    
    return level.checkFields.some(field => allData?.[field] != null);
  };

  const completedLevels = evidenceLevels.filter(l => getEvidenceStatus(l)).length;
  const progressPercent = (completedLevels / evidenceLevels.length) * 100;

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-lg bg-violet-500/10">
            <Shield className="h-5 w-5 text-violet-500" />
          </div>
          <div>
            <CardTitle className="flex items-center gap-2">
              Evidence Level Tracker
              <Tooltip>
                <TooltipTrigger>
                  <Info className="h-4 w-4 text-muted-foreground" />
                </TooltipTrigger>
                <TooltipContent className="max-w-sm">
                  <p className="text-xs">ระบบติดตามระดับหลักฐานทางวิทยาศาสตร์ 4 ระดับ ตามมาตรฐาน In Silico Research สำหรับการพัฒนาอาหารเสริมโดยไม่ต้องทดลองในมนุษย์</p>
                </TooltipContent>
              </Tooltip>
            </CardTitle>
            <CardDescription>
              ระดับหลักฐาน In Silico สำหรับการพัฒนาอาหารเสริมเชิงอุตสาหกรรม
            </CardDescription>
          </div>
        </div>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Overall Progress */}
        <div className="space-y-2">
          <div className="flex justify-between text-sm">
            <span className="text-muted-foreground">ระดับหลักฐานที่ผ่าน</span>
            <span className="font-medium">{completedLevels}/{evidenceLevels.length} ระดับ</span>
          </div>
          <Progress value={progressPercent} />
        </div>

        {/* Evidence Levels */}
        <div className="space-y-4">
          {evidenceLevels.map((level) => {
            const isCompleted = getEvidenceStatus(level);
            const LevelIcon = level.icon;
            
            return (
              <div
                key={level.level}
                className={`p-4 rounded-lg border transition-all ${
                  isCompleted ? level.borderColor + " bg-card" : "border-border/50 bg-muted/30"
                }`}
              >
                <div className="flex items-start gap-4">
                  <div className={`p-2.5 rounded-lg ${isCompleted ? level.bgColor : "bg-muted"}`}>
                    <LevelIcon className={`h-5 w-5 ${isCompleted ? level.color : "text-muted-foreground"}`} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <h4 className="font-semibold text-sm">{level.name}</h4>
                      {isCompleted ? (
                        <CheckCircle2 className="h-4 w-4 text-emerald-500" />
                      ) : (
                        <Circle className="h-4 w-4 text-muted-foreground" />
                      )}
                    </div>
                    <p className="text-xs font-medium text-muted-foreground mb-1">{level.subtitle}</p>
                    <p className="text-xs text-muted-foreground mb-2">{level.description}</p>
                    
                    <div className="flex flex-wrap gap-2 mb-2">
                      <Badge variant="outline" className="text-[10px]">
                        ความน่าเชื่อถือ: {level.reliability}
                      </Badge>
                      <Badge variant="outline" className="text-[10px]">
                        ใช้สำหรับ: {level.use}
                      </Badge>
                    </div>
                    
                    <div className="flex flex-wrap gap-1.5">
                      {level.methods.map((method) => (
                        <span key={method} className="text-[10px] px-2 py-0.5 rounded-full bg-muted text-muted-foreground">
                          {method}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </CardContent>
    </Card>
  );
}
