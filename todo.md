# AI Supplement R&D Platform - TODO

## Core Features
- [x] Database Schema สำหรับ Projects, Phases, Documents
- [x] Backend API - Project CRUD operations
- [x] Backend API - Phase management และ AI integration
- [x] Backend API - Document storage system
- [x] Backend API - Notification system

## Frontend - Dashboard & Project Management
- [x] Dashboard แสดงภาพรวมโปรเจกต์ทั้งหมด
- [x] Project list พร้อมสถานะและ Timeline
- [x] Create/Edit/Delete project
- [x] Project detail view พร้อม Phase tracker

## Frontend - 7 Phase Workflows
- [x] Phase 1: Idea Generation - ฟอร์มกำหนดเป้าหมายผลิตภัณฑ์
- [x] Phase 2: AI Screening & Discovery - Virtual Screening, Molecular Docking, Network Pharmacology
- [x] Phase 3: Safety & Toxicity Assessment - QSAR Model, ADMET Prediction
- [x] Phase 4: In Silico Optimization - Bioavailability, Formula Compatibility
- [x] Phase 5: Substantiation - Literature-based หรือ Digital Twins
- [x] Phase 6: Regulatory Check - Novel Food vs สารเดิม, เอกสาร อย.
- [x] Phase 7: Launch - สรุปผลิตภัณฑ์และแนวทางการตลาด

## Document & Notification System
- [x] ระบบจัดเก็บเอกสารในแต่ละ Phase
- [x] ระบบค้นหาและจัดหมวดหมู่เอกสาร
- [x] แจ้งเตือนเมื่อเปลี่ยน Phase สำคัญ
- [x] แจ้งเตือนเมื่อโปรเจกต์พร้อม Launch

## UI/UX
- [x] Professional dark theme design
- [x] Responsive layout
- [x] Loading states และ error handling
- [x] Progress visualization

## Additional Features
- [x] เพิ่มส่วนแสดงลิขสิทธิ์ "พัฒนาโดย ผศ.ดร.ยุทธนา พิมพ์ทองงาม"
- [x] ปรับ background ให้เป็นสีอ่อนกว่าเดิม
- [x] ย้ายข้อความ "พัฒนาโดย ผศ.ดร.ยุทธนา พิมพ์ทองงาม" ไปด้านบนสุด
- [x] แก้ไขปัญหา Error ในส่วน Molecular Docking
- [x] แก้ไข Error ในส่วน Molecular Docking (รอบที่ 2)
- [x] แก้ไข React error "Objects are not valid as a React child" ในหน้า AI Screening
- [x] แก้ไข Error ในส่วน QSAR Model Analysis
- [x] แก้ไข Error ในส่วน Phase 4: In Silico Optimization

## Industrial-Grade Upgrade (ปรับปรุงตามเอกสาร)
- [x] ปรับปรุง Phase 1: เพิ่ม Bioactive Discovery ด้วย NLP/AI (TCMSP, BATMAN-TCM links)
- [x] ปรับปรุง Phase 2: เพิ่ม Target Prediction (SwissTargetPrediction, AlphaFold links)
- [x] ปรับปรุง Phase 2: เพิ่ม Network Pharmacology detail (Cytoscape, STRING, GO/KEGG)
- [x] ปรับปรุง Phase 2: เพิ่ม Molecular Docking detail (AutoDock Vina, GOLD parameters)
- [x] ปรับปรุง Phase 3: เพิ่ม ADMET Prediction detail (SwissADME, pkCSM, ProTox-3.0)
- [x] ปรับปรุง Phase 4: เพิ่ม Formulation Optimization ด้วย AI
- [x] ปรับปรุง Phase 5: เพิ่ม Digital Twins และ In Silico Clinical Trials
- [x] ปรับปรุง Phase 6: เพิ่ม Regulatory Pathway ตาม อย. requirements
- [x] เพิ่ม Research Workflow Module (6 Phases สู่ Q1 Publication)
- [x] เพิ่ม AI Tools Directory พร้อม Tier Classification
- [x] เพิ่ม Evidence Level Tracker (Level 1-4)
- [x] ปรับปรุง AI Prompts ให้ละเอียดและแม่นยำขึ้นตามเอกสาร
- [x] อัปเกรด Virtual Screening prompt เป็น Industrial-grade (PubChem CID, UniProt IDs, KEGG pathways)
- [x] อัปเกรด Molecular Docking prompt เป็น Industrial-grade (AutoDock Vina, binding affinity thresholds)
- [x] อัปเกรด Network Pharmacology prompt เป็น Industrial-grade (STRING, CytoHubba, GO/KEGG enrichment)
- [x] อัปเกรด QSAR Toxicity prompt เป็น Industrial-grade (ProTox-3.0, pkCSM, GHS classification)
- [x] อัปเกรด ADMET Prediction prompt เป็น Industrial-grade (SwissADME, CYP450 profiling)
- [x] อัปเกรด Bioavailability Optimization prompt เป็น Industrial-grade (nano-delivery, ICH stability)
- [x] อัปเกรด Compatibility Check prompt เป็น Industrial-grade (ICH Q1A, GMP standards)
- [x] อัปเกรด Literature Search prompt เป็น Industrial-grade (PRISMA, GRADE system)
- [x] อัปเกรด Digital Twin Simulation prompt เป็น Industrial-grade (PBPK, Monte Carlo)
- [x] อัปเกรด Regulatory Analysis prompt เป็น Industrial-grade (Thai FDA, US FDA, EFSA specifics)
- [x] อัปเกรด Launch Summary prompt เป็น Industrial-grade (Q1 publication, patent strategy)
- [x] เขียน Vitest tests สำหรับ industrial-grade features

## IMRAD PDF Export Feature
- [x] Backend: สร้าง tRPC procedure สำหรับ generate PDF report
- [x] Backend: สร้าง IMRAD template (Introduction, Methods, Results, Discussion)
- [x] Backend: ดึงข้อมูลจากทุก Phase มาประกอบเป็นรายงาน
- [x] Backend: สร้าง HTML report พร้อม print-ready CSS (ใช้ browser Print/Save as PDF)
- [x] Frontend: เพิ่มปุ่ม Export IMRAD Report ในหน้า Project Detail
- [x] Frontend: สร้าง ExportReportDialog พร้อมตัวเลือก (เลือก Phase, ภาษา, ชื่อผู้วิจัย, สถาบัน)
- [x] Frontend: แสดง loading state และ completion status
- [x] Frontend: เปิดรายงานในแท็บใหม่ พร้อมปุ่ม Print/Save as PDF
- [x] เขียน Vitest tests สำหรับ export feature (21 tests passed)

## AI Tools Integration Hub & Research Report Generator
- [x] Backend: สร้าง AI Connector Hub (unified interface สำหรับ 9 tools)
- [x] Backend: Claude connector (Anthropic API)
- [x] Backend: ChatGPT connector (OpenAI API)
- [x] Backend: Gemini connector (Google AI API)
- [x] Backend: Perplexity connector (Perplexity API)
- [x] Backend: Elicit connector (Simulation Mode via Built-in LLM)
- [x] Backend: Paperpal connector (Simulation Mode via Built-in LLM)
- [x] Backend: Consensus connector (Simulation Mode via Built-in LLM)
- [x] Backend: SciSpace connector (Simulation Mode via Built-in LLM)
- [x] Backend: ResearchRabbit connector (Simulation Mode via Built-in LLM)
- [x] Backend: API key management system (save/test/delete connections)
- [x] Backend: 5-Chapter Research Report Generator (บทที่ 1-5)
- [x] Backend: Q1 Journal Manuscript Generator (IMRAD + 7 journal templates)
- [x] Frontend: AI Tools Hub page (connection status, API key management)
- [x] Frontend: Research Report Writer page (5-chapter + Q1 Manuscript)
- [x] Frontend: Q1 Manuscript Writer page (IMRAD format with journal templates)
- [x] Frontend: Report preview and export (HTML with Print/Save as PDF)
- [x] Database: ai_connections table for API keys
- [x] Database: research_reports table for report data
- [x] เขียน Vitest tests สำหรับ AI integration features (62 tests passed)

## Nexus Design System Landing Page Redesign
- [x] CSS: Nexus color palette (warm beige #f7f6f2, accent teal #01696f)
- [x] CSS: Surface layers (bg → surface → surface-2 → surface-offset)
- [x] CSS: Text 3 levels (primary #28251d, muted #7a7974, faint #bab9b4)
- [x] CSS: Dark mode variables with data-theme attribute
- [x] CSS: 4px spacing system (--space-1 to --space-32)
- [x] CSS: Fluid type scale with clamp()
- [x] Typography: Fontshare fonts (Cabinet Grotesk + Satoshi)
- [x] Section 1: Hero - Asymmetric 2-column grid
- [x] Section 2: Social Proof / Stats - 4-column metric strip
- [x] Section 3: Features Detail - Alternating 2-column rows
- [x] Section 4: Solutions / Capabilities - Bento Grid
- [x] Section 5: Testimonials - 3-column equal grid
- [x] Section 6: CTA - Full-width dark card (inverted)
- [x] Section 7: Footer - 4-column grid
- [x] Navigation: Glassmorphism sticky header with theme toggle
- [x] Buttons: Pill primary, outlined secondary
- [x] Dark Mode: Toggle with sun/moon icon
- [x] Scroll Animations: IntersectionObserver fade-up with stagger
- [x] Responsive: 375px mobile + 1280px+ desktop
- [x] Anti-patterns: No gradient buttons, no centered everything, no system fonts
- [x] Vitest tests สำหรับ Nexus landing page (26 tests passed)

## Nexus Design System Spec Compliance Refinement
- [x] CSS: OKLCH color space for shadows and alpha overlays
- [x] CSS: Prose line-length constraint (65-75ch max)
- [x] CSS: Content width constraints (1200px wide, 960px default, 640px narrow)
- [x] CSS: font-variant-numeric: tabular-nums on stats section
- [x] Navigation: Mobile hamburger menu (< 768px) with slide-down panel
- [x] Navigation: Progressive shadow on scroll detection
- [x] Accessibility: Skip-to-content link as first focusable element
- [x] Dark Mode: prefers-color-scheme auto-detection on first load
- [x] Features: Alternating 2-column with CSS order reversal
- [x] Bento Grid: hover elevation (shadow + translateY(-2px))
- [x] Testimonials: Avatar initials circle + star ratings (using blockquote)
- [x] Footer: 4-column grid (brand 2fr + 3 nav 1fr)
- [x] Buttons: Ghost variant (text-only, bg on hover)
- [x] Semantic HTML5: header, nav, main, section, article, footer
- [x] Single h1 with correct heading hierarchy (aria-labelledby on sections)
- [x] Vitest tests for Nexus spec compliance (44 tests passed, 106 total)

## NutraForge AI Landing Page Redesign
- [x] Rebrand to "NutraForge AI" with new copy and messaging
- [x] Custom SVG logo (molecule node + forge/anvil shape)
- [x] Hero: "Accelerate Supplement Discovery." + new subline + dual CTAs
- [x] Stats: "7 Phases", "9 AI Tools", "62 Tests", "7 Q1 Journals"
- [x] Features: "AI Compound Screening" + "Safety & Toxicity Prediction" alternating rows
- [x] Bento Grid: 4 cards (Systematic Literature Engine, Molecular Docking, Regulatory Intelligence, Automated Report Generation)
- [x] Testimonials: 3 English testimonials (Dr. Siriporn K., Prof. Tanawat R., Dr. Amara P.)
- [x] CTA: "Ready to Accelerate Your Research?" + 14-day free trial
- [x] Footer: NutraForge AI branding + Platform/Resources/Company columns
- [x] Nav: Platform, Research, Pricing, Resources + theme toggle + "Get Started"
- [x] Dashboard mockup visual in hero section (PubChem/SwissADME/AutoDock/STRING badges)
- [x] DashboardLayout branding updated to NutraForge AI
- [x] Update vitest tests for new content (56 tests, 118 total passed)

## Standalone Migration (remove platform dependencies)
- [x] Database: migrate Drizzle schema MySQL → SQLite (better-sqlite3)
- [x] Database: rewrite db.ts (onConflictDoUpdate, .returning() ids, auto-migrate on startup)
- [x] Database: regenerate SQLite migrations; db scripts use drizzle-kit
- [x] LLM: replace Forge/OpenAI endpoint with Anthropic Claude adapter in llm.ts (keeps OpenAI-style invokeLLM, structured output via forced tool call)
- [x] Auth: replace Manus OAuth with local JWT sessions (sdk.ts) + auth.login procedure + /login page + /api/login endpoint
- [x] Storage: replace S3/Forge proxy with local filesystem served at /uploads
- [x] Notifications: console-based no-op (no external service)
- [x] Build: remove Manus Vite plugins + allowedHosts; remove wouter patch
- [x] Cleanup: delete dead Manus helpers (Map, ManusDialog, dataApi, imageGeneration, map, voiceTranscription, manusTypes)
- [x] Cookies: same-origin sameSite=lax
- [x] Config: .env.example, README.md, updated CLAUDE.md / ENV_SETUP.md
- [x] Verified: typecheck clean, 118/118 tests pass, production build + server boot + login/me end-to-end
