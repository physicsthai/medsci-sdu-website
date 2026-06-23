import { Badge } from "@/components/ui/badge";
import { ExternalLink, Wrench } from "lucide-react";
import { useState } from "react";

interface Tool {
  name: string;
  url: string;
  description: string;
  tier: string;
}

interface PhaseToolLinksProps {
  phase: number;
  className?: string;
}

const phaseTools: Record<number, Tool[]> = {
  1: [
    { name: "PubChem", url: "https://pubchem.ncbi.nlm.nih.gov", description: "ค้นหาสารประกอบจากฐานข้อมูล NCBI", tier: "ฟรี" },
    { name: "TCMSP", url: "https://tcmspw.com", description: "ฐานข้อมูลสมุนไพรและเป้าหมายยา", tier: "ฟรี" },
    { name: "Perplexity Pro", url: "https://perplexity.ai", description: "ค้นหาแนวโน้มตลาดและงานวิจัย", tier: "Freemium" },
    { name: "Consensus AI", url: "https://consensus.app", description: "ค้นหา Evidence-based Research", tier: "Freemium" },
  ],
  2: [
    { name: "SwissTargetPrediction", url: "http://swisstargetprediction.ch", description: "ทำนายโปรตีนเป้าหมาย", tier: "ฟรี" },
    { name: "AlphaFold", url: "https://alphafold.ebi.ac.uk", description: "โครงสร้างโปรตีนจาก AI", tier: "ฟรี" },
    { name: "AutoDock Vina", url: "https://vina.scripps.edu", description: "Molecular Docking", tier: "ฟรี" },
    { name: "STRING", url: "https://string-db.org", description: "PPI Network Analysis", tier: "ฟรี" },
    { name: "Cytoscape", url: "https://cytoscape.org", description: "Network Visualization", tier: "ฟรี" },
    { name: "DAVID", url: "https://david.ncifcrf.gov", description: "GO/KEGG Enrichment", tier: "ฟรี" },
    { name: "ShinyGO", url: "http://bioinformatics.sdstate.edu/go/", description: "GO Enrichment Analysis", tier: "ฟรี" },
    { name: "BATMAN-TCM", url: "http://bionet.ncpsb.org.cn/batman", description: "Herb-Target Prediction", tier: "ฟรี" },
  ],
  3: [
    { name: "SwissADME", url: "http://swissadme.ch", description: "ADME & Pharmacokinetics", tier: "ฟรี" },
    { name: "pkCSM", url: "https://biosig.lab.uq.edu.au/pkcsm/", description: "ADMET/Toxicity Prediction", tier: "ฟรี" },
    { name: "ProTox-3.0", url: "https://tox.charite.de/protox3/", description: "Toxicity Prediction", tier: "ฟรี" },
    { name: "ADMETsar", url: "http://lmmd.ecust.edu.cn/admetsar2/", description: "ML-based ADMET", tier: "ฟรี" },
    { name: "RDKit (Lipinski)", url: "https://www.rdkit.org", description: "Drug-likeness Filter", tier: "ฟรี" },
  ],
  4: [
    { name: "SwissADME", url: "http://swissadme.ch", description: "Bioavailability Prediction", tier: "ฟรี" },
    { name: "pkCSM", url: "https://biosig.lab.uq.edu.au/pkcsm/", description: "Pharmacokinetics Optimization", tier: "ฟรี" },
    { name: "PubChem", url: "https://pubchem.ncbi.nlm.nih.gov", description: "Compound Compatibility Data", tier: "ฟรี" },
  ],
  5: [
    { name: "Elicit", url: "https://elicit.com", description: "Systematic Literature Review", tier: "Freemium" },
    { name: "Consensus AI", url: "https://consensus.app", description: "Evidence Synthesis", tier: "Freemium" },
    { name: "SciSpace", url: "https://typeset.io", description: "PDF Deep Reading", tier: "Freemium" },
    { name: "scite.ai", url: "https://scite.ai", description: "Citation Analysis", tier: "Freemium" },
    { name: "ResearchRabbit", url: "https://researchrabbit.ai", description: "Literature Discovery", tier: "ฟรี" },
    { name: "Connected Papers", url: "https://connectedpapers.com", description: "Citation Mapping", tier: "ฟรี" },
  ],
  6: [
    { name: "Thai FDA", url: "https://www.fda.moph.go.th", description: "อย. ประเทศไทย", tier: "ฟรี" },
    { name: "US FDA GRAS", url: "https://www.fda.gov/food/food-ingredients-packaging/generally-recognized-safe-gras", description: "GRAS Database", tier: "ฟรี" },
    { name: "EFSA", url: "https://www.efsa.europa.eu", description: "European Food Safety Authority", tier: "ฟรี" },
    { name: "Codex Alimentarius", url: "https://www.fao.org/fao-who-codexalimentarius", description: "International Food Standards", tier: "ฟรี" },
  ],
  7: [
    { name: "Paperpal", url: "https://paperpal.com", description: "Academic Editing & Q1 Check", tier: "Freemium" },
    { name: "Elicit", url: "https://elicit.com", description: "Final Literature Verification", tier: "Freemium" },
    { name: "Perplexity Pro", url: "https://perplexity.ai", description: "Market & Launch Research", tier: "Freemium" },
  ],
};

export default function PhaseToolLinks({ phase, className = "" }: PhaseToolLinksProps) {
  const [expanded, setExpanded] = useState(false);
  const tools = phaseTools[phase] || [];
  
  if (tools.length === 0) return null;
  
  const displayTools = expanded ? tools : tools.slice(0, 3);

  return (
    <div className={`bg-muted/30 rounded-lg p-4 ${className}`}>
      <div className="flex items-center justify-between mb-3">
        <h4 className="text-xs font-semibold flex items-center gap-1.5 text-muted-foreground">
          <Wrench className="h-3.5 w-3.5" />
          เครื่องมือวิจัยที่เกี่ยวข้อง (Phase {phase})
        </h4>
        {tools.length > 3 && (
          <button
            onClick={() => setExpanded(!expanded)}
            className="text-[10px] text-primary hover:underline"
          >
            {expanded ? "แสดงน้อยลง" : `ดูทั้งหมด (${tools.length})`}
          </button>
        )}
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2">
        {displayTools.map((tool) => (
          <a
            key={tool.name}
            href={tool.url}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 p-2 rounded-md border border-border/50 hover:border-primary/50 hover:bg-background transition-all group"
          >
            <div className="flex-1 min-w-0">
              <p className="text-xs font-medium group-hover:text-primary transition-colors truncate">{tool.name}</p>
              <p className="text-[10px] text-muted-foreground truncate">{tool.description}</p>
            </div>
            <div className="flex items-center gap-1 shrink-0">
              <Badge variant="secondary" className="text-[9px] h-4 px-1">{tool.tier}</Badge>
              <ExternalLink className="h-3 w-3 text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity" />
            </div>
          </a>
        ))}
      </div>
    </div>
  );
}
