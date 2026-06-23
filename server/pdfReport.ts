/**
 * IMRAD PDF Report Generator
 * Generates professional research reports in IMRAD format
 * (Introduction, Methods, Results, And Discussion)
 */

export interface PhaseDataBundle {
  project: {
    name: string;
    description?: string | null;
    currentPhase: string;
    status: string;
    createdAt: Date;
  };
  ideaGeneration: any;
  aiScreening: any;
  safetyAssessment: any;
  optimization: any;
  substantiation: any;
  regulatoryCheck: any;
  launch: any;
}

export interface ReportConfig {
  language: "th" | "en";
  includePhases: string[];
  authorName?: string;
  institution?: string;
}

const PHASE_LABELS: Record<string, { th: string; en: string }> = {
  idea_generation: { th: "การสร้างแนวคิด", en: "Idea Generation" },
  ai_screening: { th: "การคัดกรองด้วย AI", en: "AI Screening & Discovery" },
  safety_assessment: { th: "การประเมินความปลอดภัย", en: "Safety & Toxicity Assessment" },
  optimization: { th: "การปรับปรุงสูตร", en: "In Silico Optimization" },
  substantiation: { th: "การยืนยันหลักฐาน", en: "Evidence Substantiation" },
  regulatory_check: { th: "การตรวจสอบกฎระเบียบ", en: "Regulatory Compliance" },
  launch: { th: "การเปิดตัวผลิตภัณฑ์", en: "Product Launch" },
};

const CATEGORY_LABELS: Record<string, { th: string; en: string }> = {
  sleep: { th: "การนอนหลับ", en: "Sleep Support" },
  skin: { th: "ผิวพรรณ", en: "Skin Health" },
  weight_loss: { th: "ลดน้ำหนัก", en: "Weight Management" },
  energy: { th: "พลังงาน", en: "Energy Enhancement" },
  immunity: { th: "ภูมิคุ้มกัน", en: "Immune Support" },
  digestion: { th: "ระบบย่อยอาหาร", en: "Digestive Health" },
  cognitive: { th: "สมองและความจำ", en: "Cognitive Function" },
  joint_health: { th: "ข้อต่อ", en: "Joint Health" },
  heart_health: { th: "หัวใจและหลอดเลือด", en: "Cardiovascular Health" },
  other: { th: "อื่นๆ", en: "Other" },
};

function safeJsonParse(data: any): any {
  if (!data) return null;
  if (typeof data === "object") return data;
  try {
    return JSON.parse(data);
  } catch {
    return null;
  }
}

function formatDate(date: Date | string | null | undefined, lang: "th" | "en"): string {
  if (!date) return lang === "th" ? "ไม่ระบุ" : "N/A";
  const d = new Date(date);
  if (lang === "th") {
    return d.toLocaleDateString("th-TH", { year: "numeric", month: "long", day: "numeric" });
  }
  return d.toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" });
}

function escapeHtml(str: string): string {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

// ============ SECTION BUILDERS ============

function buildTitlePage(data: PhaseDataBundle, config: ReportConfig): string {
  const lang = config.language;
  const idea = data.ideaGeneration;
  const category = idea?.productCategory ? (CATEGORY_LABELS[idea.productCategory]?.[lang] || idea.productCategory) : "";

  const title = lang === "th"
    ? `การวิจัยและพัฒนาผลิตภัณฑ์อาหารเสริม${category ? ` ด้าน${category}` : ""} ด้วยปัญญาประดิษฐ์`
    : `AI-Driven Research and Development of ${category ? `${category} ` : ""}Dietary Supplement`;

  const subtitle = data.project.name;
  const author = config.authorName || (lang === "th" ? "ผู้วิจัย" : "Researcher");
  const institution = config.institution || (lang === "th" ? "สถาบันวิจัย" : "Research Institution");
  const date = formatDate(new Date(), lang);

  return `
    <div class="title-page">
      <div class="title-content">
        <p class="report-type">${lang === "th" ? "รายงานวิจัย" : "Research Report"}</p>
        <h1 class="report-title">${escapeHtml(title)}</h1>
        <h2 class="report-subtitle">${escapeHtml(subtitle)}</h2>
        <div class="report-meta">
          <p class="author">${escapeHtml(author)}</p>
          <p class="institution">${escapeHtml(institution)}</p>
          <p class="date">${date}</p>
        </div>
        <div class="methodology-badge">
          <p>${lang === "th" ? "วิธีวิจัย: In Silico Computational Analysis" : "Methodology: In Silico Computational Analysis"}</p>
          <p>${lang === "th" ? "รูปแบบรายงาน: IMRAD Format" : "Report Format: IMRAD Format"}</p>
        </div>
      </div>
    </div>
  `;
}

function buildAbstract(data: PhaseDataBundle, config: ReportConfig): string {
  const lang = config.language;
  const idea = data.ideaGeneration;
  const screening = data.aiScreening;
  const safety = data.safetyAssessment;
  const optimization = data.optimization;

  const compounds = safeJsonParse(screening?.selectedCompounds) || safeJsonParse(screening?.recommendedCompounds) || [];
  const compoundNames = Array.isArray(compounds)
    ? compounds.map((c: any) => c?.name || c?.compound || c).filter(Boolean).slice(0, 5).join(", ")
    : "";

  const safetyScore = safety?.overallSafetyScore;
  const bioScore = optimization?.bioavailabilityScore;

  const abstractText = lang === "th"
    ? `การศึกษานี้มีวัตถุประสงค์เพื่อพัฒนาผลิตภัณฑ์อาหารเสริมสำหรับ${idea?.targetAudience || "กลุ่มเป้าหมาย"} โดยใช้เทคโนโลยีปัญญาประดิษฐ์ (AI) ในการคัดกรองและวิเคราะห์สารออกฤทธิ์ทางชีวภาพ ผ่านกระบวนการ Virtual Screening, Molecular Docking, Network Pharmacology, QSAR Toxicity Prediction, ADMET Analysis และ Digital Twin Simulation${compoundNames ? ` สารสำคัญที่คัดเลือกได้แก่ ${compoundNames}` : ""}${safetyScore ? ` คะแนนความปลอดภัยโดยรวม ${safetyScore}/100` : ""}${bioScore ? ` คะแนนชีวปริมาณออกฤทธิ์ ${bioScore}/100` : ""} ผลการศึกษาแสดงให้เห็นว่าการใช้ AI สามารถเร่งกระบวนการ R&D ได้อย่างมีประสิทธิภาพ โดยไม่จำเป็นต้องทำการทดลองในมนุษย์ในขั้นตอนเบื้องต้น`
    : `This study aimed to develop a dietary supplement for ${idea?.targetAudience || "target population"} using artificial intelligence (AI) technologies for bioactive compound screening and analysis. The methodology encompassed Virtual Screening, Molecular Docking, Network Pharmacology, QSAR Toxicity Prediction, ADMET Analysis, and Digital Twin Simulation.${compoundNames ? ` Key compounds identified include ${compoundNames}.` : ""}${safetyScore ? ` Overall safety score: ${safetyScore}/100.` : ""}${bioScore ? ` Bioavailability score: ${bioScore}/100.` : ""} The results demonstrate that AI can effectively accelerate the R&D process without requiring human clinical trials in preliminary stages.`;

  const keywords = lang === "th"
    ? "อาหารเสริม, ปัญญาประดิษฐ์, In Silico, Virtual Screening, Molecular Docking, Network Pharmacology, ADMET"
    : "Dietary Supplement, Artificial Intelligence, In Silico, Virtual Screening, Molecular Docking, Network Pharmacology, ADMET";

  return `
    <div class="section abstract-section">
      <h2 class="section-title">${lang === "th" ? "บทคัดย่อ" : "Abstract"}</h2>
      <p class="abstract-text">${escapeHtml(abstractText)}</p>
      <p class="keywords"><strong>${lang === "th" ? "คำสำคัญ:" : "Keywords:"}</strong> ${escapeHtml(keywords)}</p>
    </div>
  `;
}

function buildIntroduction(data: PhaseDataBundle, config: ReportConfig): string {
  const lang = config.language;
  const idea = data.ideaGeneration;
  const category = idea?.productCategory ? (CATEGORY_LABELS[idea.productCategory]?.[lang] || idea.productCategory) : "";

  const sections = [];

  // Background
  sections.push(lang === "th"
    ? `<h3>1.1 ความเป็นมาและความสำคัญ</h3>
       <p>ปัจจุบันอุตสาหกรรมอาหารเสริมมีมูลค่าตลาดทั่วโลกสูงกว่า 150,000 ล้านเหรียญสหรัฐ และมีแนวโน้มเติบโตอย่างต่อเนื่อง การพัฒนาผลิตภัณฑ์อาหารเสริมแบบดั้งเดิมต้องใช้เวลาและทรัพยากรจำนวนมาก โดยเฉพาะในขั้นตอนการทดลองทางคลินิก การนำเทคโนโลยีปัญญาประดิษฐ์ (AI) มาใช้ในกระบวนการวิจัยและพัฒนาสามารถลดระยะเวลาและค่าใช้จ่ายได้อย่างมีนัยสำคัญ</p>
       ${idea?.problemStatement ? `<p>${escapeHtml(idea.problemStatement)}</p>` : ""}
       ${idea?.marketResearch ? `<p><strong>ข้อมูลตลาด:</strong> ${escapeHtml(idea.marketResearch)}</p>` : ""}`
    : `<h3>1.1 Background and Significance</h3>
       <p>The global dietary supplement market currently exceeds $150 billion and continues to grow steadily. Traditional supplement development requires significant time and resources, particularly in clinical trial stages. The application of Artificial Intelligence (AI) in research and development can significantly reduce both timeframes and costs.</p>
       ${idea?.problemStatement ? `<p>${escapeHtml(idea.problemStatement)}</p>` : ""}
       ${idea?.marketResearch ? `<p><strong>Market Research:</strong> ${escapeHtml(idea.marketResearch)}</p>` : ""}`
  );

  // Objectives
  sections.push(lang === "th"
    ? `<h3>1.2 วัตถุประสงค์</h3>
       <ol>
         <li>เพื่อคัดกรองและค้นหาสารออกฤทธิ์ทางชีวภาพที่มีศักยภาพสำหรับ${category || "กลุ่มเป้าหมาย"} ด้วยเทคโนโลยี AI</li>
         <li>เพื่อประเมินความปลอดภัยและคุณสมบัติทางเภสัชจลนศาสตร์ (ADMET) ของสารที่คัดเลือก</li>
         <li>เพื่อปรับปรุงสูตรผลิตภัณฑ์ให้มีชีวปริมาณออกฤทธิ์สูงสุด</li>
         <li>เพื่อยืนยันประสิทธิผลด้วยหลักฐานเชิงวรรณกรรมและ Digital Twin Simulation</li>
         <li>เพื่อตรวจสอบความสอดคล้องกับกฎระเบียบ อย. และมาตรฐานสากล</li>
       </ol>
       ${idea?.desiredOutcome ? `<p><strong>ผลลัพธ์ที่คาดหวัง:</strong> ${escapeHtml(idea.desiredOutcome)}</p>` : ""}`
    : `<h3>1.2 Objectives</h3>
       <ol>
         <li>To screen and identify potential bioactive compounds for ${category || "target application"} using AI technologies</li>
         <li>To evaluate safety and pharmacokinetic properties (ADMET) of selected compounds</li>
         <li>To optimize formulation for maximum bioavailability</li>
         <li>To substantiate efficacy through literature evidence and Digital Twin Simulation</li>
         <li>To verify compliance with FDA regulations and international standards</li>
       </ol>
       ${idea?.desiredOutcome ? `<p><strong>Expected Outcome:</strong> ${escapeHtml(idea.desiredOutcome)}</p>` : ""}`
  );

  // Scope
  sections.push(lang === "th"
    ? `<h3>1.3 ขอบเขตการวิจัย</h3>
       <p>การศึกษานี้ใช้วิธีการ In Silico เป็นหลัก ครอบคลุม 7 ขั้นตอน ได้แก่ การสร้างแนวคิด, การคัดกรองด้วย AI, การประเมินความปลอดภัย, การปรับปรุงสูตร, การยืนยันหลักฐาน, การตรวจสอบกฎระเบียบ และการเตรียมเปิดตัวผลิตภัณฑ์ โดยใช้เครื่องมือ AI และฐานข้อมูลที่ได้รับการยอมรับในระดับสากล เช่น PubChem, TCMSP, SwissTargetPrediction, AutoDock Vina, STRING, SwissADME, ProTox-3.0 และ pkCSM</p>
       ${idea?.targetAudience ? `<p><strong>กลุ่มเป้าหมาย:</strong> ${escapeHtml(idea.targetAudience)}</p>` : ""}`
    : `<h3>1.3 Research Scope</h3>
       <p>This study primarily employs In Silico methodologies across 7 phases: Idea Generation, AI Screening, Safety Assessment, Formula Optimization, Evidence Substantiation, Regulatory Compliance, and Product Launch Preparation. The research utilizes internationally recognized AI tools and databases including PubChem, TCMSP, SwissTargetPrediction, AutoDock Vina, STRING, SwissADME, ProTox-3.0, and pkCSM.</p>
       ${idea?.targetAudience ? `<p><strong>Target Population:</strong> ${escapeHtml(idea.targetAudience)}</p>` : ""}`
  );

  return `
    <div class="section">
      <h2 class="section-title">${lang === "th" ? "1. บทนำ (Introduction)" : "1. Introduction"}</h2>
      ${sections.join("\n")}
    </div>
  `;
}

function buildMethods(data: PhaseDataBundle, config: ReportConfig): string {
  const lang = config.language;
  const includedPhases = config.includePhases;

  let content = "";

  if (includedPhases.includes("ai_screening")) {
    content += lang === "th"
      ? `<h3>2.1 การคัดกรองสารด้วย AI (AI Screening & Discovery)</h3>
         <h4>2.1.1 Virtual Screening</h4>
         <p>ใช้ฐานข้อมูล PubChem, TCMSP (Traditional Chinese Medicine Systems Pharmacology) และ BATMAN-TCM ในการค้นหาสารออกฤทธิ์ทางชีวภาพ โดยกำหนดเกณฑ์การคัดกรองตาม Lipinski's Rule of Five และ Drug-likeness score ใช้ SwissTargetPrediction สำหรับการทำนายเป้าหมายโปรตีน (Target Prediction) โดยกำหนด confidence threshold > 0.7</p>
         <h4>2.1.2 Molecular Docking</h4>
         <p>ใช้ AutoDock Vina สำหรับการจำลอง Molecular Docking โดยดึงโครงสร้างโปรตีนจาก Protein Data Bank (PDB) หรือ AlphaFold Database กำหนดเกณฑ์ binding affinity ที่ดีกว่า -7.0 kcal/mol สำหรับการคัดเลือกสารที่มีศักยภาพ</p>
         <h4>2.1.3 Network Pharmacology</h4>
         <p>สร้าง Protein-Protein Interaction (PPI) Network ด้วย STRING Database วิเคราะห์ Hub Genes ด้วย CytoHubba plugin ใน Cytoscape ทำ GO (Gene Ontology) และ KEGG Pathway Enrichment Analysis โดยกำหนด FDR < 0.05</p>`
      : `<h3>2.1 AI Screening & Discovery</h3>
         <h4>2.1.1 Virtual Screening</h4>
         <p>Bioactive compounds were screened using PubChem, TCMSP (Traditional Chinese Medicine Systems Pharmacology), and BATMAN-TCM databases. Screening criteria followed Lipinski's Rule of Five and Drug-likeness scoring. SwissTargetPrediction was employed for target prediction with a confidence threshold > 0.7.</p>
         <h4>2.1.2 Molecular Docking</h4>
         <p>AutoDock Vina was used for molecular docking simulations. Protein structures were retrieved from the Protein Data Bank (PDB) or AlphaFold Database. Compounds with binding affinity better than -7.0 kcal/mol were selected as potential candidates.</p>
         <h4>2.1.3 Network Pharmacology</h4>
         <p>Protein-Protein Interaction (PPI) networks were constructed using the STRING Database. Hub genes were identified using the CytoHubba plugin in Cytoscape. GO (Gene Ontology) and KEGG Pathway Enrichment Analysis were performed with FDR < 0.05.</p>`;
  }

  if (includedPhases.includes("safety_assessment")) {
    content += lang === "th"
      ? `<h3>2.2 การประเมินความปลอดภัย (Safety & Toxicity Assessment)</h3>
         <h4>2.2.1 QSAR Toxicity Prediction</h4>
         <p>ใช้ ProTox-3.0 สำหรับการทำนายค่า LD50 และ Toxicity Class ตามมาตรฐาน GHS (Globally Harmonized System) ใช้ pkCSM และ ADMETsar สำหรับการทำนายความเป็นพิษเฉพาะอวัยวะ รวมถึง hERG inhibition, Ames test, hepatotoxicity และ skin sensitization</p>
         <h4>2.2.2 ADMET Prediction</h4>
         <p>ใช้ SwissADME สำหรับการวิเคราะห์ Bioavailability Radar และ Pharmacokinetic Properties ใช้ pkCSM สำหรับการทำนาย ADMET parameters ครอบคลุม Absorption (Caco-2 permeability, HIA), Distribution (VDss, BBB penetration), Metabolism (CYP450 substrate/inhibitor profiling), Excretion (Total Clearance, Renal OCT2) และ Toxicity endpoints</p>`
      : `<h3>2.2 Safety & Toxicity Assessment</h3>
         <h4>2.2.1 QSAR Toxicity Prediction</h4>
         <p>ProTox-3.0 was used for LD50 prediction and Toxicity Class assignment according to GHS (Globally Harmonized System) standards. pkCSM and ADMETsar were employed for organ-specific toxicity prediction, including hERG inhibition, Ames test, hepatotoxicity, and skin sensitization.</p>
         <h4>2.2.2 ADMET Prediction</h4>
         <p>SwissADME was used for Bioavailability Radar analysis and Pharmacokinetic Properties evaluation. pkCSM was employed for comprehensive ADMET parameter prediction covering Absorption (Caco-2 permeability, HIA), Distribution (VDss, BBB penetration), Metabolism (CYP450 substrate/inhibitor profiling), Excretion (Total Clearance, Renal OCT2), and Toxicity endpoints.</p>`;
  }

  if (includedPhases.includes("optimization")) {
    content += lang === "th"
      ? `<h3>2.3 การปรับปรุงสูตร (In Silico Optimization)</h3>
         <p>ใช้เทคนิค Nano-delivery Systems (Liposomal, SNEDDS, Phytosome, Cyclodextrin) สำหรับการเพิ่มชีวปริมาณออกฤทธิ์ วิเคราะห์ปฏิสัมพันธ์ระหว่างสารในสูตร (Compound-Compound Interactions) ทำนายเสถียรภาพตามมาตรฐาน ICH Q1A (25°C/60%RH, 40°C/75%RH)</p>`
      : `<h3>2.3 In Silico Optimization</h3>
         <p>Nano-delivery systems (Liposomal, SNEDDS, Phytosome, Cyclodextrin) were evaluated for bioavailability enhancement. Compound-compound interactions were analyzed for the formulation. Stability prediction followed ICH Q1A guidelines (25°C/60%RH, 40°C/75%RH).</p>`;
  }

  if (includedPhases.includes("substantiation")) {
    content += lang === "th"
      ? `<h3>2.4 การยืนยันหลักฐาน (Evidence Substantiation)</h3>
         <p>ทำ Systematic Review ตามแนวทาง PRISMA 2020 ค้นหาวรรณกรรมจาก PubMed, Cochrane Library, Scopus และ Web of Science ประเมินคุณภาพหลักฐานด้วย GRADE System ใช้ Newcastle-Ottawa Scale สำหรับ Observational Studies ทำ Digital Twin Simulation ด้วย PBPK (Physiologically Based Pharmacokinetic) Modeling และ Monte Carlo Simulation สำหรับ Virtual Population Analysis</p>`
      : `<h3>2.4 Evidence Substantiation</h3>
         <p>A Systematic Review was conducted following PRISMA 2020 guidelines. Literature was searched across PubMed, Cochrane Library, Scopus, and Web of Science. Evidence quality was assessed using the GRADE System. Newcastle-Ottawa Scale was applied for Observational Studies. Digital Twin Simulation employed PBPK (Physiologically Based Pharmacokinetic) Modeling and Monte Carlo Simulation for Virtual Population Analysis.</p>`;
  }

  if (includedPhases.includes("regulatory_check")) {
    content += lang === "th"
      ? `<h3>2.5 การตรวจสอบกฎระเบียบ (Regulatory Compliance)</h3>
         <p>ตรวจสอบสถานะทางกฎหมายของสารแต่ละชนิดตามกฎระเบียบ อย. ไทย, US FDA (DSHEA 1994), EU (EFSA Novel Food Regulation) และ Codex Alimentarius วิเคราะห์ประเภท Health Claims ที่อนุญาต (Structure/Function Claims, Health Claims, Qualified Health Claims)</p>`
      : `<h3>2.5 Regulatory Compliance</h3>
         <p>Legal status of each compound was verified against Thai FDA regulations, US FDA (DSHEA 1994), EU (EFSA Novel Food Regulation), and Codex Alimentarius standards. Permitted Health Claim types were analyzed (Structure/Function Claims, Health Claims, Qualified Health Claims).</p>`;
  }

  return `
    <div class="section">
      <h2 class="section-title">${lang === "th" ? "2. วิธีดำเนินการวิจัย (Methods)" : "2. Methods"}</h2>
      ${content || `<p>${lang === "th" ? "ไม่มีข้อมูลเฟสที่เลือก" : "No phase data selected"}</p>`}
    </div>
  `;
}

function buildResults(data: PhaseDataBundle, config: ReportConfig): string {
  const lang = config.language;
  const includedPhases = config.includePhases;
  let content = "";

  // AI Screening Results
  if (includedPhases.includes("ai_screening") && data.aiScreening) {
    const screening = data.aiScreening;
    const vsResults = safeJsonParse(screening.virtualScreeningResults);
    const dockingResults = safeJsonParse(screening.molecularDockingResults);
    const networkResults = safeJsonParse(screening.networkPharmacologyResults);
    const selectedCompounds = safeJsonParse(screening.selectedCompounds) || safeJsonParse(screening.recommendedCompounds);

    content += lang === "th" ? `<h3>3.1 ผลการคัดกรองด้วย AI</h3>` : `<h3>3.1 AI Screening Results</h3>`;

    if (vsResults) {
      const compounds = vsResults.compounds || vsResults;
      if (Array.isArray(compounds) && compounds.length > 0) {
        content += `<h4>${lang === "th" ? "3.1.1 Virtual Screening" : "3.1.1 Virtual Screening"}</h4>`;
        content += `<table><thead><tr>
          <th>${lang === "th" ? "สาร" : "Compound"}</th>
          <th>${lang === "th" ? "กลไกการออกฤทธิ์" : "Mechanism"}</th>
          <th>${lang === "th" ? "คะแนน" : "Score"}</th>
          <th>${lang === "th" ? "ระดับหลักฐาน" : "Evidence Level"}</th>
        </tr></thead><tbody>`;
        for (const c of compounds.slice(0, 10)) {
          content += `<tr>
            <td>${escapeHtml(c.name || c.compound || "N/A")}</td>
            <td>${escapeHtml(c.mechanism || "N/A")}</td>
            <td>${c.efficacyScore || c.score || "N/A"}</td>
            <td>${escapeHtml(c.evidenceLevel || "In Silico Level 1")}</td>
          </tr>`;
        }
        content += `</tbody></table>`;
      }
    }

    if (dockingResults) {
      const results = dockingResults.dockingResults || dockingResults;
      if (Array.isArray(results) && results.length > 0) {
        content += `<h4>${lang === "th" ? "3.1.2 Molecular Docking" : "3.1.2 Molecular Docking"}</h4>`;
        content += `<table><thead><tr>
          <th>${lang === "th" ? "สาร" : "Compound"}</th>
          <th>${lang === "th" ? "เป้าหมาย" : "Target"}</th>
          <th>Binding Affinity (kcal/mol)</th>
          <th>${lang === "th" ? "ปฏิสัมพันธ์" : "Interactions"}</th>
        </tr></thead><tbody>`;
        for (const r of results.slice(0, 10)) {
          const interactions = Array.isArray(r.interactions) ? r.interactions.join(", ") : (r.interactions || "N/A");
          content += `<tr>
            <td>${escapeHtml(r.compound || r.name || "N/A")}</td>
            <td>${escapeHtml(r.target || r.protein || "N/A")}</td>
            <td>${r.bindingAffinity || r.binding_affinity || "N/A"}</td>
            <td>${escapeHtml(interactions)}</td>
          </tr>`;
        }
        content += `</tbody></table>`;
      }
    }

    if (networkResults) {
      content += `<h4>${lang === "th" ? "3.1.3 Network Pharmacology" : "3.1.3 Network Pharmacology"}</h4>`;
      const ppi = networkResults.ppiNetwork || networkResults;
      if (ppi.nodes || ppi.edges) {
        content += `<p>${lang === "th" ? "PPI Network:" : "PPI Network:"} ${ppi.nodes || "N/A"} nodes, ${ppi.edges || "N/A"} edges</p>`;
      }
      const hubGenes = networkResults.hubGenes;
      if (Array.isArray(hubGenes) && hubGenes.length > 0) {
        content += `<p><strong>Hub Genes:</strong> ${hubGenes.map((g: any) => g.name || g.gene || g).join(", ")}</p>`;
      }
      if (networkResults.summary) {
        content += `<p>${escapeHtml(typeof networkResults.summary === "string" ? networkResults.summary : JSON.stringify(networkResults.summary))}</p>`;
      }
    }

    if (screening.aiAnalysisSummary) {
      content += `<p><strong>${lang === "th" ? "สรุปผลการวิเคราะห์:" : "Analysis Summary:"}</strong> ${escapeHtml(screening.aiAnalysisSummary)}</p>`;
    }
  }

  // Safety Assessment Results
  if (includedPhases.includes("safety_assessment") && data.safetyAssessment) {
    const safety = data.safetyAssessment;
    content += lang === "th" ? `<h3>3.2 ผลการประเมินความปลอดภัย</h3>` : `<h3>3.2 Safety Assessment Results</h3>`;

    const qsarResults = safeJsonParse(safety.qsarResults);
    if (qsarResults) {
      const toxResults = qsarResults.toxicityResults || qsarResults;
      if (Array.isArray(toxResults) && toxResults.length > 0) {
        content += `<h4>${lang === "th" ? "3.2.1 QSAR Toxicity Prediction" : "3.2.1 QSAR Toxicity Prediction"}</h4>`;
        content += `<table><thead><tr>
          <th>${lang === "th" ? "สาร" : "Compound"}</th>
          <th>LD50 (mg/kg)</th>
          <th>${lang === "th" ? "ระดับพิษ" : "Toxicity Class"}</th>
          <th>Ames Test</th>
          <th>${lang === "th" ? "ความเสี่ยง" : "Risk Level"}</th>
        </tr></thead><tbody>`;
        for (const t of toxResults.slice(0, 10)) {
          content += `<tr>
            <td>${escapeHtml(t.compound || t.name || "N/A")}</td>
            <td>${t.ld50 || "N/A"}</td>
            <td>${escapeHtml(t.toxicityClass || t.toxicity_class || "N/A")}</td>
            <td>${escapeHtml(t.amesTest || t.ames_test || "N/A")}</td>
            <td>${escapeHtml(t.overallRisk || t.risk || "N/A")}</td>
          </tr>`;
        }
        content += `</tbody></table>`;
      }
    }

    if (safety.overallSafetyScore) {
      content += `<p><strong>${lang === "th" ? "คะแนนความปลอดภัยโดยรวม:" : "Overall Safety Score:"}</strong> ${safety.overallSafetyScore}/100</p>`;
    }
    if (safety.riskAssessment) {
      content += `<p><strong>${lang === "th" ? "การประเมินความเสี่ยง:" : "Risk Assessment:"}</strong> ${escapeHtml(safety.riskAssessment)}</p>`;
    }
    if (safety.safetyRecommendations) {
      content += `<p><strong>${lang === "th" ? "คำแนะนำด้านความปลอดภัย:" : "Safety Recommendations:"}</strong> ${escapeHtml(safety.safetyRecommendations)}</p>`;
    }
  }

  // Optimization Results
  if (includedPhases.includes("optimization") && data.optimization) {
    const opt = data.optimization;
    content += lang === "th" ? `<h3>3.3 ผลการปรับปรุงสูตร</h3>` : `<h3>3.3 Optimization Results</h3>`;

    if (opt.bioavailabilityScore) {
      content += `<p><strong>${lang === "th" ? "คะแนนชีวปริมาณออกฤทธิ์:" : "Bioavailability Score:"}</strong> ${opt.bioavailabilityScore}/100</p>`;
    }

    const formula = safeJsonParse(opt.finalFormula);
    if (Array.isArray(formula) && formula.length > 0) {
      content += `<h4>${lang === "th" ? "สูตรที่ปรับปรุงแล้ว" : "Optimized Formula"}</h4>`;
      content += `<table><thead><tr>
        <th>${lang === "th" ? "สาร" : "Compound"}</th>
        <th>${lang === "th" ? "ปริมาณ" : "Amount"}</th>
        <th>${lang === "th" ? "รูปแบบ" : "Form"}</th>
      </tr></thead><tbody>`;
      for (const f of formula) {
        content += `<tr>
          <td>${escapeHtml(f.compound || f.name || "N/A")}</td>
          <td>${escapeHtml(f.optimizedAmount || f.amount || "N/A")}</td>
          <td>${escapeHtml(f.form || "N/A")}</td>
        </tr>`;
      }
      content += `</tbody></table>`;
    }

    if (opt.dosageRecommendations) {
      content += `<p><strong>${lang === "th" ? "คำแนะนำการรับประทาน:" : "Dosage Recommendations:"}</strong> ${escapeHtml(opt.dosageRecommendations)}</p>`;
    }
    if (opt.deliveryMethod) {
      content += `<p><strong>${lang === "th" ? "รูปแบบการนำส่ง:" : "Delivery Method:"}</strong> ${escapeHtml(opt.deliveryMethod)}</p>`;
    }
  }

  // Substantiation Results
  if (includedPhases.includes("substantiation") && data.substantiation) {
    const sub = data.substantiation;
    content += lang === "th" ? `<h3>3.4 ผลการยืนยันหลักฐาน</h3>` : `<h3>3.4 Substantiation Results</h3>`;

    if (sub.clinicalEvidenceSummary) {
      content += `<p>${escapeHtml(sub.clinicalEvidenceSummary)}</p>`;
    }

    const dtResults = safeJsonParse(sub.digitalTwinResults);
    if (dtResults) {
      const simResults = dtResults.simulationResults || dtResults;
      if (simResults.virtualPatients) {
        content += `<h4>Digital Twin Simulation</h4>`;
        content += `<table><thead><tr>
          <th>${lang === "th" ? "พารามิเตอร์" : "Parameter"}</th>
          <th>${lang === "th" ? "ค่า" : "Value"}</th>
        </tr></thead><tbody>`;
        content += `<tr><td>${lang === "th" ? "จำนวนผู้ป่วยเสมือน" : "Virtual Patients"}</td><td>${simResults.virtualPatients?.toLocaleString() || "N/A"}</td></tr>`;
        content += `<tr><td>${lang === "th" ? "อัตราการตอบสนอง" : "Responder Rate"}</td><td>${simResults.responderRate || "N/A"}%</td></tr>`;
        content += `<tr><td>${lang === "th" ? "ประสิทธิผลเฉลี่ย" : "Average Efficacy"}</td><td>${simResults.averageEfficacy || "N/A"}%</td></tr>`;
        content += `<tr><td>${lang === "th" ? "ระยะเวลาออกฤทธิ์" : "Time to Effect"}</td><td>${simResults.timeToEffect || "N/A"}</td></tr>`;
        if (simResults.confidenceInterval) {
          content += `<tr><td>${lang === "th" ? "ช่วงความเชื่อมั่น" : "Confidence Interval"}</td><td>${simResults.confidenceInterval}</td></tr>`;
        }
        content += `</tbody></table>`;
      }
    }

    const claims = safeJsonParse(sub.claimsSupported);
    if (Array.isArray(claims) && claims.length > 0) {
      content += `<p><strong>${lang === "th" ? "Claims ที่ได้รับการสนับสนุน:" : "Supported Claims:"}</strong></p><ul>`;
      for (const claim of claims) {
        content += `<li>${escapeHtml(typeof claim === "string" ? claim : claim.claim || JSON.stringify(claim))}</li>`;
      }
      content += `</ul>`;
    }
  }

  // Regulatory Results
  if (includedPhases.includes("regulatory_check") && data.regulatoryCheck) {
    const reg = data.regulatoryCheck;
    content += lang === "th" ? `<h3>3.5 ผลการตรวจสอบกฎระเบียบ</h3>` : `<h3>3.5 Regulatory Compliance Results</h3>`;

    if (reg.compoundType) {
      content += `<p><strong>${lang === "th" ? "ประเภทสาร:" : "Compound Type:"}</strong> ${reg.compoundType === "existing" ? (lang === "th" ? "สารเดิมที่ได้รับอนุญาต" : "Existing Approved Ingredient") : (lang === "th" ? "Novel Food" : "Novel Food")}</p>`;
    }

    const allowedClaims = safeJsonParse(reg.allowedClaims);
    if (Array.isArray(allowedClaims) && allowedClaims.length > 0) {
      content += `<p><strong>${lang === "th" ? "Claims ที่อนุญาต:" : "Allowed Claims:"}</strong></p><ul>`;
      for (const claim of allowedClaims) {
        content += `<li>${escapeHtml(typeof claim === "string" ? claim : claim.claim || JSON.stringify(claim))}</li>`;
      }
      content += `</ul>`;
    }

    if (reg.regulatoryNotes) {
      content += `<p>${escapeHtml(reg.regulatoryNotes)}</p>`;
    }
    if (reg.approvalStatus) {
      content += `<p><strong>${lang === "th" ? "สถานะการอนุมัติ:" : "Approval Status:"}</strong> ${escapeHtml(reg.approvalStatus)}</p>`;
    }
  }

  // Launch Results
  if (includedPhases.includes("launch") && data.launch) {
    const launch = data.launch;
    content += lang === "th" ? `<h3>3.6 ข้อมูลผลิตภัณฑ์</h3>` : `<h3>3.6 Product Information</h3>`;

    if (launch.finalProductName) {
      content += `<p><strong>${lang === "th" ? "ชื่อผลิตภัณฑ์:" : "Product Name:"}</strong> ${escapeHtml(launch.finalProductName)}</p>`;
    }
    if (launch.productDescription) {
      content += `<p>${escapeHtml(launch.productDescription)}</p>`;
    }
  }

  return `
    <div class="section">
      <h2 class="section-title">${lang === "th" ? "3. ผลการวิจัย (Results)" : "3. Results"}</h2>
      ${content || `<p>${lang === "th" ? "ยังไม่มีผลการวิจัย - กรุณาดำเนินการวิเคราะห์ในแต่ละเฟสก่อน" : "No results available yet - please complete phase analyses first"}</p>`}
    </div>
  `;
}

function buildDiscussion(data: PhaseDataBundle, config: ReportConfig): string {
  const lang = config.language;
  const screening = data.aiScreening;
  const safety = data.safetyAssessment;
  const optimization = data.optimization;
  const substantiation = data.substantiation;

  const compounds = safeJsonParse(screening?.selectedCompounds) || safeJsonParse(screening?.recommendedCompounds) || [];
  const compoundCount = Array.isArray(compounds) ? compounds.length : 0;

  let content = "";

  // Key findings
  content += lang === "th"
    ? `<h3>4.1 สรุปผลสำคัญ</h3>
       <p>จากการศึกษาด้วยวิธี In Silico ครบทุกขั้นตอน พบว่า:</p>
       <ul>
         ${compoundCount > 0 ? `<li>คัดกรองสารออกฤทธิ์ได้ ${compoundCount} ชนิดที่มีศักยภาพ ผ่านเกณฑ์ Drug-likeness และ Binding Affinity</li>` : ""}
         ${safety?.overallSafetyScore ? `<li>คะแนนความปลอดภัยโดยรวม ${safety.overallSafetyScore}/100 แสดงถึง${safety.overallSafetyScore >= 70 ? "ความปลอดภัยในระดับที่ยอมรับได้" : "ความจำเป็นในการศึกษาเพิ่มเติม"}</li>` : ""}
         ${optimization?.bioavailabilityScore ? `<li>สามารถปรับปรุงชีวปริมาณออกฤทธิ์ได้คะแนน ${optimization.bioavailabilityScore}/100 ด้วยเทคนิค Nano-delivery</li>` : ""}
       </ul>`
    : `<h3>4.1 Key Findings</h3>
       <p>The comprehensive In Silico study revealed the following key findings:</p>
       <ul>
         ${compoundCount > 0 ? `<li>${compoundCount} potential bioactive compounds were identified through Drug-likeness and Binding Affinity screening criteria</li>` : ""}
         ${safety?.overallSafetyScore ? `<li>Overall safety score of ${safety.overallSafetyScore}/100 indicates ${safety.overallSafetyScore >= 70 ? "acceptable safety profile" : "need for further investigation"}</li>` : ""}
         ${optimization?.bioavailabilityScore ? `<li>Bioavailability optimization achieved a score of ${optimization.bioavailabilityScore}/100 using nano-delivery techniques</li>` : ""}
       </ul>`;

  // Limitations
  content += lang === "th"
    ? `<h3>4.2 ข้อจำกัดของการศึกษา</h3>
       <p>การศึกษานี้ใช้วิธี In Silico เป็นหลัก ซึ่งมีข้อจำกัดดังนี้:</p>
       <ol>
         <li>ผลการทำนายจาก AI อาจมีความคลาดเคลื่อนจากสภาวะจริงในร่างกาย (In Vivo)</li>
         <li>การจำลอง Digital Twin ใช้ข้อมูลจากฐานข้อมูลที่มีอยู่ ซึ่งอาจไม่ครอบคลุมประชากรทุกกลุ่ม</li>
         <li>ยังไม่ได้ทำการทดลองทางคลินิกในมนุษย์จริง</li>
         <li>ข้อมูลปฏิสัมพันธ์ระหว่างยาอาจไม่ครบถ้วน</li>
       </ol>`
    : `<h3>4.2 Study Limitations</h3>
       <p>This study primarily employed In Silico methods, which have the following limitations:</p>
       <ol>
         <li>AI predictions may deviate from actual In Vivo conditions</li>
         <li>Digital Twin simulations rely on existing database information, which may not cover all population groups</li>
         <li>No actual human clinical trials were conducted</li>
         <li>Drug interaction data may be incomplete</li>
       </ol>`;

  // Recommendations
  content += lang === "th"
    ? `<h3>4.3 ข้อเสนอแนะ</h3>
       <ol>
         <li>ควรดำเนินการทดสอบ In Vitro เพื่อยืนยันผลการทำนายจาก AI</li>
         <li>ควรทำการศึกษาเสถียรภาพของผลิตภัณฑ์ตามมาตรฐาน ICH</li>
         <li>ควรพิจารณาการทดลองทางคลินิกขนาดเล็ก (Pilot Study) เพื่อยืนยันประสิทธิผล</li>
         <li>ควรจดทะเบียนผลิตภัณฑ์กับ อย. ก่อนการจำหน่าย</li>
         <li>ควรเตรียมต้นฉบับบทความวิจัยสำหรับตีพิมพ์ในวารสาร Q1</li>
       </ol>`
    : `<h3>4.3 Recommendations</h3>
       <ol>
         <li>In Vitro testing should be conducted to validate AI predictions</li>
         <li>Product stability studies following ICH guidelines should be performed</li>
         <li>A pilot clinical study should be considered to confirm efficacy</li>
         <li>Product registration with relevant regulatory authorities should be completed before commercialization</li>
         <li>A research manuscript should be prepared for Q1 journal publication</li>
       </ol>`;

  return `
    <div class="section">
      <h2 class="section-title">${lang === "th" ? "4. อภิปรายผล (Discussion)" : "4. Discussion"}</h2>
      ${content}
    </div>
  `;
}

function buildReferences(config: ReportConfig): string {
  const lang = config.language;

  return `
    <div class="section references-section">
      <h2 class="section-title">${lang === "th" ? "เอกสารอ้างอิง (References)" : "References"}</h2>
      <ol class="references">
        <li>Daina, A., Michielin, O., & Zoete, V. (2017). SwissADME: a free web tool to evaluate pharmacokinetics, drug-likeness and medicinal chemistry friendliness of small molecules. <em>Scientific Reports</em>, 7, 42717.</li>
        <li>Banerjee, P., et al. (2024). ProTox-3.0: a webserver for the prediction of toxicity of chemicals. <em>Nucleic Acids Research</em>, 52(W1), W513-W520.</li>
        <li>Trott, O., & Olson, A. J. (2010). AutoDock Vina: improving the speed and accuracy of docking with a new scoring function. <em>Journal of Computational Chemistry</em>, 31(2), 455-461.</li>
        <li>Szklarczyk, D., et al. (2023). The STRING database in 2023: protein-protein association networks and functional enrichment analyses. <em>Nucleic Acids Research</em>, 51(D1), D483-D489.</li>
        <li>Shannon, P., et al. (2003). Cytoscape: a software environment for integrated models of biomolecular interaction networks. <em>Genome Research</em>, 13(11), 2498-2504.</li>
        <li>Ru, J., et al. (2014). TCMSP: a database of systems pharmacology for drug discovery from herbal medicines. <em>Journal of Cheminformatics</em>, 6, 13.</li>
        <li>Pires, D. E. V., Blundell, T. L., & Ascher, D. B. (2015). pkCSM: Predicting Small-Molecule Pharmacokinetic and Toxicity Properties Using Graph-Based Signatures. <em>Journal of Medicinal Chemistry</em>, 58(9), 4066-4072.</li>
        <li>Page, M. J., et al. (2021). The PRISMA 2020 statement: an updated guideline for reporting systematic reviews. <em>BMJ</em>, 372, n71.</li>
        <li>Guyatt, G. H., et al. (2008). GRADE: an emerging consensus on rating quality of evidence and strength of recommendations. <em>BMJ</em>, 336(7650), 924-926.</li>
        <li>Jumper, J., et al. (2021). Highly accurate protein structure prediction with AlphaFold. <em>Nature</em>, 596(7873), 583-589.</li>
      </ol>
    </div>
  `;
}

// ============ MAIN HTML BUILDER ============

export function generateReportHTML(data: PhaseDataBundle, config: ReportConfig): string {
  const lang = config.language;

  return `<!DOCTYPE html>
<html lang="${lang}">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${escapeHtml(data.project.name)} - IMRAD Report</title>
  <style>
    @import url('https://fonts.googleapis.com/css2?family=Sarabun:wght@300;400;600;700&family=Noto+Sans+Thai:wght@300;400;600;700&display=swap');

    * { margin: 0; padding: 0; box-sizing: border-box; }

    body {
      font-family: 'Sarabun', 'Noto Sans Thai', sans-serif;
      font-size: 11pt;
      line-height: 1.8;
      color: #1a1a1a;
      background: #fff;
      max-width: 210mm;
      margin: 0 auto;
      padding: 20mm 25mm;
    }

    .title-page {
      min-height: 250mm;
      display: flex;
      align-items: center;
      justify-content: center;
      text-align: center;
      page-break-after: always;
    }

    .title-content { max-width: 80%; }

    .report-type {
      font-size: 14pt;
      color: #059669;
      font-weight: 600;
      letter-spacing: 3px;
      text-transform: uppercase;
      margin-bottom: 24px;
    }

    .report-title {
      font-size: 22pt;
      font-weight: 700;
      color: #064e3b;
      line-height: 1.4;
      margin-bottom: 16px;
    }

    .report-subtitle {
      font-size: 16pt;
      font-weight: 400;
      color: #374151;
      margin-bottom: 48px;
    }

    .report-meta { margin-bottom: 48px; }
    .report-meta p { font-size: 12pt; color: #6b7280; margin-bottom: 4px; }
    .author { font-weight: 600; color: #1f2937 !important; font-size: 14pt !important; }

    .methodology-badge {
      display: inline-block;
      border: 2px solid #059669;
      border-radius: 8px;
      padding: 12px 24px;
    }
    .methodology-badge p {
      font-size: 10pt;
      color: #059669;
      font-weight: 600;
    }

    .section {
      margin-bottom: 24px;
      page-break-inside: avoid;
    }

    .section-title {
      font-size: 16pt;
      font-weight: 700;
      color: #064e3b;
      border-bottom: 3px solid #059669;
      padding-bottom: 8px;
      margin-bottom: 16px;
      page-break-after: avoid;
    }

    h3 {
      font-size: 13pt;
      font-weight: 700;
      color: #065f46;
      margin-top: 20px;
      margin-bottom: 8px;
      page-break-after: avoid;
    }

    h4 {
      font-size: 11pt;
      font-weight: 600;
      color: #047857;
      margin-top: 12px;
      margin-bottom: 6px;
    }

    p { margin-bottom: 10px; text-align: justify; }

    ol, ul {
      margin-left: 24px;
      margin-bottom: 12px;
    }

    li { margin-bottom: 4px; }

    table {
      width: 100%;
      border-collapse: collapse;
      margin: 12px 0;
      font-size: 9.5pt;
      page-break-inside: avoid;
    }

    thead { background: #ecfdf5; }

    th {
      padding: 8px 10px;
      text-align: left;
      font-weight: 700;
      color: #064e3b;
      border: 1px solid #d1d5db;
    }

    td {
      padding: 6px 10px;
      border: 1px solid #d1d5db;
      vertical-align: top;
    }

    tr:nth-child(even) { background: #f9fafb; }

    .abstract-section {
      background: #f0fdf4;
      border-left: 4px solid #059669;
      padding: 16px 20px;
      border-radius: 0 8px 8px 0;
    }

    .abstract-text {
      font-style: italic;
      font-size: 10.5pt;
    }

    .keywords {
      font-size: 10pt;
      margin-top: 12px;
      color: #374151;
    }

    .references-section ol {
      list-style-type: decimal;
      padding-left: 24px;
    }

    .references-section li {
      font-size: 9.5pt;
      margin-bottom: 8px;
      text-align: justify;
    }

    .references-section em {
      font-style: italic;
    }

    .footer-info {
      margin-top: 40px;
      padding-top: 16px;
      border-top: 1px solid #d1d5db;
      font-size: 9pt;
      color: #9ca3af;
      text-align: center;
    }

    @media print {
      body { padding: 15mm 20mm; }
      .title-page { min-height: 270mm; }
    }
  </style>
</head>
<body>
  ${buildTitlePage(data, config)}
  ${buildAbstract(data, config)}
  ${buildIntroduction(data, config)}
  ${buildMethods(data, config)}
  ${buildResults(data, config)}
  ${buildDiscussion(data, config)}
  ${buildReferences(config)}
  <div class="footer-info">
    <p>${lang === "th" ? "สร้างโดย AI Supplement R&D Platform" : "Generated by AI Supplement R&D Platform"} | ${formatDate(new Date(), lang)}</p>
    <p>${lang === "th" ? "รายงานนี้สร้างจากการวิเคราะห์ In Silico ด้วย AI - ไม่ใช่ผลการทดลองทางคลินิก" : "This report is based on In Silico AI analysis - not clinical trial results"}</p>
  </div>
</body>
</html>`;
}
