import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ExternalLink, Database, Microscope, FlaskConical, Shield, Brain, BookOpen, FileSearch, Sparkles } from "lucide-react";
import { useState } from "react";

type ToolCategory = "all" | "screening" | "target" | "docking" | "safety" | "network" | "formulation" | "literature" | "publication";

interface ResearchTool {
  name: string;
  url: string;
  description: string;
  descriptionTh: string;
  category: ToolCategory[];
  tier: "free" | "freemium" | "paid";
  phase: number[];
}

const tools: ResearchTool[] = [
  // Phase 1-2: Bioactive Discovery & Target Prediction
  { name: "PubChem", url: "https://pubchem.ncbi.nlm.nih.gov", description: "Chemical compound database by NCBI", descriptionTh: "ฐานข้อมูลสารเคมีจาก NCBI", category: ["screening"], tier: "free", phase: [1, 2] },
  { name: "TCMSP", url: "https://tcmspw.com", description: "Traditional Chinese Medicine Systems Pharmacology", descriptionTh: "ฐานข้อมูลสมุนไพรจีนและเป้าหมายยา", category: ["screening", "target"], tier: "free", phase: [1, 2] },
  { name: "BATMAN-TCM", url: "http://bionet.ncpsb.org.cn/batman", description: "AI-based herb-target prediction", descriptionTh: "ทำนายเป้าหมายสมุนไพรด้วย AI", category: ["screening", "target"], tier: "free", phase: [1, 2] },
  { name: "SwissTargetPrediction", url: "http://swisstargetprediction.ch", description: "Predict protein targets of small molecules", descriptionTh: "ทำนายโปรตีนเป้าหมายของโมเลกุลขนาดเล็ก", category: ["target"], tier: "free", phase: [2] },
  { name: "AlphaFold Database", url: "https://alphafold.ebi.ac.uk", description: "AI-predicted protein structures by DeepMind", descriptionTh: "โครงสร้างโปรตีนจาก AI ของ DeepMind", category: ["target", "docking"], tier: "free", phase: [2] },
  { name: "UniProt", url: "https://www.uniprot.org", description: "Comprehensive protein sequence & function database", descriptionTh: "ฐานข้อมูลลำดับและหน้าที่โปรตีน", category: ["target"], tier: "free", phase: [2] },
  
  // Phase 2: Molecular Docking & Network Pharmacology
  { name: "AutoDock Vina", url: "https://vina.scripps.edu", description: "Open-source molecular docking program", descriptionTh: "โปรแกรม Molecular Docking แบบ Open-source", category: ["docking"], tier: "free", phase: [2] },
  { name: "STRING", url: "https://string-db.org", description: "Protein-Protein Interaction Networks", descriptionTh: "เครือข่ายปฏิสัมพันธ์โปรตีน-โปรตีน (PPI)", category: ["network"], tier: "free", phase: [2] },
  { name: "Cytoscape", url: "https://cytoscape.org", description: "Network visualization & analysis platform", descriptionTh: "แพลตฟอร์มวิเคราะห์และแสดงผลเครือข่าย", category: ["network"], tier: "free", phase: [2] },
  { name: "DAVID Bioinformatics", url: "https://david.ncifcrf.gov", description: "GO/KEGG Enrichment Analysis", descriptionTh: "วิเคราะห์ GO/KEGG Enrichment", category: ["network"], tier: "free", phase: [2] },
  { name: "ShinyGO", url: "http://bioinformatics.sdstate.edu/go/", description: "Interactive GO enrichment analysis", descriptionTh: "วิเคราะห์ GO Enrichment แบบ Interactive", category: ["network"], tier: "free", phase: [2] },
  
  // Phase 3: Safety & ADMET
  { name: "SwissADME", url: "http://swissadme.ch", description: "ADME properties & pharmacokinetics prediction", descriptionTh: "ทำนายคุณสมบัติ ADME และเภสัชจลนศาสตร์", category: ["safety"], tier: "free", phase: [3] },
  { name: "pkCSM", url: "https://biosig.lab.uq.edu.au/pkcsm/", description: "ADMET/Toxicity prediction using graph-based signatures", descriptionTh: "ทำนาย ADMET/ความเป็นพิษด้วย Graph-based ML", category: ["safety"], tier: "free", phase: [3] },
  { name: "ProTox-3.0", url: "https://tox.charite.de/protox3/", description: "Toxicity prediction for chemical compounds", descriptionTh: "ทำนายความเป็นพิษของสารเคมี", category: ["safety"], tier: "free", phase: [3] },
  { name: "ADMETsar", url: "http://lmmd.ecust.edu.cn/admetsar2/", description: "ML-based ADMET property prediction", descriptionTh: "ทำนายคุณสมบัติ ADMET ด้วย Machine Learning", category: ["safety"], tier: "free", phase: [3] },
  { name: "Lipinski Filter (RDKit)", url: "https://www.rdkit.org", description: "Drug-likeness filter (Lipinski's Rule of Five)", descriptionTh: "กรองคุณสมบัติคล้ายยาตาม Lipinski's Rule", category: ["safety"], tier: "free", phase: [3] },
  
  // Phase 4: Formulation
  { name: "FormulationAI", url: "https://formulationai.com", description: "AI-driven formulation optimization", descriptionTh: "ปรับสูตรอาหารเสริมด้วย AI", category: ["formulation"], tier: "freemium", phase: [4] },
  
  // Phase 5: Literature & Publication Tools
  { name: "Elicit", url: "https://elicit.com", description: "AI research assistant for systematic review", descriptionTh: "ผู้ช่วยวิจัย AI สำหรับ Systematic Review", category: ["literature", "publication"], tier: "freemium", phase: [5, 7] },
  { name: "Perplexity Pro", url: "https://perplexity.ai", description: "AI search with real-time citations", descriptionTh: "ค้นหา AI พร้อมอ้างอิงแบบ Real-time", category: ["literature", "publication"], tier: "freemium", phase: [5, 7] },
  { name: "Consensus AI", url: "https://consensus.app", description: "Evidence-based research search engine", descriptionTh: "เครื่องมือค้นหางานวิจัยแบบ Evidence-based", category: ["literature", "publication"], tier: "freemium", phase: [5, 7] },
  { name: "SciSpace", url: "https://typeset.io", description: "PDF deep reading & research copilot", descriptionTh: "อ่าน PDF เชิงลึกและผู้ช่วยวิจัย", category: ["literature", "publication"], tier: "freemium", phase: [5, 7] },
  { name: "scite.ai", url: "https://scite.ai", description: "Citation analysis (supporting vs contradicting)", descriptionTh: "วิเคราะห์การอ้างอิง (สนับสนุน vs ขัดแย้ง)", category: ["literature", "publication"], tier: "freemium", phase: [5, 7] },
  { name: "ResearchRabbit", url: "https://researchrabbit.ai", description: "Free iterative literature discovery", descriptionTh: "ค้นพบงานวิจัยแบบ Iterative (ฟรี)", category: ["literature", "publication"], tier: "free", phase: [5, 7] },
  { name: "Connected Papers", url: "https://connectedpapers.com", description: "Visual citation mapping", descriptionTh: "แผนผังการอ้างอิงแบบ Visual", category: ["literature", "publication"], tier: "free", phase: [5, 7] },
  { name: "Paperpal", url: "https://paperpal.com", description: "Academic editing & Q1 submission check", descriptionTh: "ตรวจสอบและแก้ไขบทความวิชาการระดับ Q1", category: ["publication"], tier: "freemium", phase: [7] },
  { name: "Felo AI", url: "https://felo.ai", description: "Multilingual AI search", descriptionTh: "ค้นหา AI หลายภาษา", category: ["literature"], tier: "free", phase: [5] },
];

const categories: { key: ToolCategory; label: string; icon: any }[] = [
  { key: "all", label: "ทั้งหมด", icon: Database },
  { key: "screening", label: "Bioactive Screening", icon: Microscope },
  { key: "target", label: "Target Prediction", icon: Brain },
  { key: "docking", label: "Molecular Docking", icon: FlaskConical },
  { key: "network", label: "Network Pharmacology", icon: Sparkles },
  { key: "safety", label: "Safety/ADMET", icon: Shield },
  { key: "formulation", label: "Formulation", icon: FlaskConical },
  { key: "literature", label: "Literature Review", icon: BookOpen },
  { key: "publication", label: "Publication Tools", icon: FileSearch },
];

export default function ToolsDirectory() {
  const [activeCategory, setActiveCategory] = useState<ToolCategory>("all");

  const filteredTools = activeCategory === "all"
    ? tools
    : tools.filter(t => t.category.includes(activeCategory));

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg bg-blue-500/10">
              <Database className="h-5 w-5 text-blue-500" />
            </div>
            <div>
              <CardTitle>Research Tools & Databases Directory</CardTitle>
              <CardDescription>
                เครื่องมือวิจัยและฐานข้อมูลฟรีสำหรับการพัฒนาอาหารเสริมเชิงอุตสาหกรรม
              </CardDescription>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          {/* Category Filter */}
          <div className="flex flex-wrap gap-2 mb-6">
            {categories.map((cat) => (
              <button
                key={cat.key}
                onClick={() => setActiveCategory(cat.key)}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium transition-all ${
                  activeCategory === cat.key
                    ? "bg-primary text-primary-foreground"
                    : "bg-muted text-muted-foreground hover:bg-muted/80"
                }`}
              >
                <cat.icon className="h-3 w-3" />
                {cat.label}
              </button>
            ))}
          </div>

          {/* Tools Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
            {filteredTools.map((tool) => (
              <a
                key={tool.name}
                href={tool.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group p-4 rounded-lg border border-border/50 hover:border-primary/50 hover:shadow-md transition-all bg-card"
              >
                <div className="flex items-start justify-between mb-2">
                  <h4 className="font-semibold text-sm group-hover:text-primary transition-colors">
                    {tool.name}
                  </h4>
                  <ExternalLink className="h-3.5 w-3.5 text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity" />
                </div>
                <p className="text-xs text-muted-foreground mb-3">{tool.descriptionTh}</p>
                <div className="flex items-center gap-2 flex-wrap">
                  <Badge variant={tool.tier === "free" ? "default" : "secondary"} className="text-[10px] h-5">
                    {tool.tier === "free" ? "ฟรี" : tool.tier === "freemium" ? "ฟรี/มีแบบเสียเงิน" : "เสียเงิน"}
                  </Badge>
                  {tool.phase.map(p => (
                    <span key={p} className="text-[10px] px-1.5 py-0.5 rounded bg-muted text-muted-foreground">
                      Phase {p}
                    </span>
                  ))}
                </div>
              </a>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
