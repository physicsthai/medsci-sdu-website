import { useMemo, useState } from "react";
import {
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  Clapperboard,
  Download,
  Hash,
  Quote,
  RotateCcw,
  Sparkles,
  Wand2,
} from "lucide-react";
import * as api from "@/lib/api";
import type {
  AnalyzeResponse,
  ContentVariant,
  IdeateOptions,
  IdeateResponse,
  RenderJob,
} from "@/lib/types";
import { cn, formatDuration } from "@/lib/utils";
import {
  Badge,
  Button,
  Card,
  Field,
  Input,
  Select,
  Spinner,
  TextArea,
} from "@/components/ui";
import { detectPlatformClient, PlatformIcon } from "@/components/PlatformIcon";

type Step = 1 | 2 | 3 | 4;

const STEPS = [
  { n: 1, label: "วางลิงก์" },
  { n: 2, label: "ตั้งค่า" },
  { n: 3, label: "เลือกคอนเทนต์" },
  { n: 4, label: "เรนเดอร์" },
] as const;

const DEFAULT_OPTIONS: IdeateOptions = {
  language: "th",
  tone: "energetic",
  audience: "ผู้ชม TikTok ทั่วไป",
  durationTargetSec: 45,
  variantCount: 2,
};

export default function App() {
  const [step, setStep] = useState<Step>(1);
  const [url, setUrl] = useState("");
  const [error, setError] = useState<string | null>(null);

  const [analyzing, setAnalyzing] = useState(false);
  const [analysis, setAnalysis] = useState<AnalyzeResponse | null>(null);
  const [transcript, setTranscript] = useState("");

  const [options, setOptions] = useState<IdeateOptions>(DEFAULT_OPTIONS);

  const [ideating, setIdeating] = useState(false);
  const [ideas, setIdeas] = useState<IdeateResponse | null>(null);
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const [job, setJob] = useState<RenderJob | null>(null);

  const platform = useMemo(() => detectPlatformClient(url), [url]);
  const selected = ideas?.variants.find((v) => v.id === selectedId) ?? null;

  function resetAll() {
    setStep(1);
    setUrl("");
    setError(null);
    setAnalysis(null);
    setTranscript("");
    setOptions(DEFAULT_OPTIONS);
    setIdeas(null);
    setSelectedId(null);
    setJob(null);
  }

  async function handleAnalyze() {
    setError(null);
    setAnalyzing(true);
    try {
      const result = await api.analyze(url.trim());
      setAnalysis(result);
      setTranscript(result.transcript ?? "");
      setStep(2);
    } catch (e) {
      setError(e instanceof Error ? e.message : "วิเคราะห์วิดีโอไม่สำเร็จ");
    } finally {
      setAnalyzing(false);
    }
  }

  async function handleIdeate() {
    if (!analysis) return;
    setError(null);
    setIdeating(true);
    try {
      const result = await api.ideate(
        analysis.source,
        transcript.trim() || null,
        options,
      );
      setIdeas(result);
      setSelectedId(result.variants[0]?.id ?? null);
      setStep(3);
    } catch (e) {
      setError(e instanceof Error ? e.message : "สร้างคอนเทนต์ไม่สำเร็จ");
    } finally {
      setIdeating(false);
    }
  }

  async function handleRender() {
    if (!analysis || !selected) return;
    setError(null);
    setStep(4);
    try {
      const created = await api.startRender(analysis.source, selected, options);
      setJob(created);
      await api.pollJob(created.id, setJob);
    } catch (e) {
      setError(e instanceof Error ? e.message : "เรนเดอร์ไม่สำเร็จ");
    }
  }

  return (
    <div className="mx-auto flex min-h-full max-w-5xl flex-col gap-6 px-4 py-8 sm:px-6">
      <Header onReset={resetAll} />
      <Stepper current={step} />

      {error && (
        <div className="flex items-start gap-2 rounded-xl border border-red-400/30 bg-red-500/10 px-4 py-3 text-sm text-red-200">
          <AlertTriangle className="mt-0.5 size-4 shrink-0" />
          <span>{error}</span>
        </div>
      )}

      {step === 1 && (
        <StepInput
          url={url}
          setUrl={setUrl}
          platform={platform}
          analyzing={analyzing}
          onAnalyze={handleAnalyze}
        />
      )}

      {step === 2 && analysis && (
        <StepConfigure
          analysis={analysis}
          transcript={transcript}
          setTranscript={setTranscript}
          options={options}
          setOptions={setOptions}
          ideating={ideating}
          onBack={() => setStep(1)}
          onIdeate={handleIdeate}
        />
      )}

      {step === 3 && ideas && (
        <StepIdeas
          ideas={ideas}
          selectedId={selectedId}
          setSelectedId={setSelectedId}
          onBack={() => setStep(2)}
          onRender={handleRender}
          canRender={!!selected}
        />
      )}

      {step === 4 && (
        <StepRender job={job} onBack={() => setStep(3)} onReset={resetAll} />
      )}

      <Footer />
    </div>
  );
}

function Header({ onReset }: { onReset: () => void }) {
  return (
    <header className="flex flex-wrap items-center justify-between gap-3">
      <div className="flex items-center gap-3">
        <div className="grid size-11 place-items-center rounded-2xl bg-[var(--color-gold)] text-[#1a1505]">
          <Wand2 className="size-6" />
        </div>
        <div>
          <h1 className="text-xl font-extrabold tracking-tight sm:text-2xl">
            Content Remix Studio
          </h1>
          <p className="text-sm text-white/60">
            แปลงวิดีโอ TikTok · YouTube · Facebook ให้เป็นคอนเทนต์ใหม่ที่สร้างสรรค์กว่าเดิม
          </p>
        </div>
      </div>
      <Button variant="ghost" onClick={onReset} className="shrink-0">
        <RotateCcw className="size-4" /> เริ่มใหม่
      </Button>
    </header>
  );
}

function Stepper({ current }: { current: Step }) {
  return (
    <ol className="flex items-center gap-2 text-xs sm:text-sm">
      {STEPS.map((s, i) => {
        const active = s.n === current;
        const done = s.n < current;
        return (
          <li key={s.n} className="flex flex-1 items-center gap-2">
            <span
              className={cn(
                "grid size-7 shrink-0 place-items-center rounded-full border font-semibold",
                active && "border-[var(--color-gold)] bg-[var(--color-gold)] text-[#1a1505]",
                done && "border-emerald-400/60 bg-emerald-400/20 text-emerald-200",
                !active && !done && "border-white/20 text-white/50",
              )}
            >
              {done ? <CheckCircle2 className="size-4" /> : s.n}
            </span>
            <span className={cn(active ? "text-white" : "text-white/50")}>
              {s.label}
            </span>
            {i < STEPS.length - 1 && (
              <span className="hidden h-px flex-1 bg-white/10 sm:block" />
            )}
          </li>
        );
      })}
    </ol>
  );
}

function StepInput({
  url,
  setUrl,
  platform,
  analyzing,
  onAnalyze,
}: {
  url: string;
  setUrl: (v: string) => void;
  platform: ReturnType<typeof detectPlatformClient>;
  analyzing: boolean;
  onAnalyze: () => void;
}) {
  const valid = url.trim().length > 0 && platform !== "unknown";
  return (
    <Card className="flex flex-col gap-4">
      <div className="flex items-center gap-2 text-lg font-bold">
        <Sparkles className="size-5 text-[var(--color-gold)]" />
        วางลิงก์วิดีโอที่แชร์มา
      </div>
      <p className="text-sm text-white/60">
        คัดลอกลิงก์จากปุ่ม “แชร์” ใน TikTok, YouTube หรือ Facebook แล้ววางที่นี่
      </p>
      <div className="flex flex-col gap-3 sm:flex-row">
        <Input
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter" && valid && !analyzing) onAnalyze();
          }}
          placeholder="https://www.tiktok.com/@user/video/123..."
          className="flex-1"
          autoFocus
        />
        <Button onClick={onAnalyze} loading={analyzing} disabled={!valid}>
          วิเคราะห์ <ArrowRight className="size-4" />
        </Button>
      </div>
      {url.trim().length > 0 && (
        <div className="flex items-center gap-2 text-sm">
          <span className="text-white/50">ตรวจพบ:</span>
          <PlatformIcon platform={platform} />
          {platform === "unknown" && (
            <span className="text-amber-300">
              — รองรับเฉพาะ TikTok, YouTube, Facebook
            </span>
          )}
        </div>
      )}
      <div className="grid gap-3 sm:grid-cols-3">
        {[
          { Icon: Quote, t: "ดึงโครงเนื้อหา", d: "อ่านคำบรรยาย/สคริปต์ต้นฉบับ" },
          { Icon: Sparkles, t: "สร้างใหม่ด้วย AI", d: "มุมใหม่ ดึงดูดกว่าเดิม ไม่ลอกของเดิม" },
          { Icon: Clapperboard, t: "พร้อมโพสต์", d: "ได้ไฟล์ 9:16 หรือชุดคอนเทนต์" },
        ].map(({ Icon, t, d }) => (
          <div key={t} className="rounded-xl border border-white/10 bg-white/[0.03] p-3">
            <Icon className="mb-1.5 size-5 text-[var(--color-gold)]" />
            <div className="text-sm font-semibold">{t}</div>
            <div className="text-xs text-white/55">{d}</div>
          </div>
        ))}
      </div>
    </Card>
  );
}

function StepConfigure({
  analysis,
  transcript,
  setTranscript,
  options,
  setOptions,
  ideating,
  onBack,
  onIdeate,
}: {
  analysis: AnalyzeResponse;
  transcript: string;
  setTranscript: (v: string) => void;
  options: IdeateOptions;
  setOptions: (v: IdeateOptions) => void;
  ideating: boolean;
  onBack: () => void;
  onIdeate: () => void;
}) {
  const { source } = analysis;
  return (
    <div className="grid gap-4 lg:grid-cols-2">
      <Card className="flex flex-col gap-3">
        <div className="flex items-center justify-between">
          <span className="text-sm font-semibold text-white/70">วิดีโอต้นฉบับ</span>
          <PlatformIcon platform={source.platform} />
        </div>
        {source.thumbnail ? (
          <img
            src={source.thumbnail}
            alt={source.title}
            className="aspect-video w-full rounded-xl object-cover"
          />
        ) : (
          <div className="grid aspect-video w-full place-items-center rounded-xl bg-white/5 text-white/40">
            <Clapperboard className="size-10" />
          </div>
        )}
        <div className="font-semibold">{source.title}</div>
        <div className="flex flex-wrap gap-2 text-xs text-white/55">
          {source.author && <Badge>โดย {source.author}</Badge>}
          <Badge>ความยาว {formatDuration(source.durationSec)}</Badge>
          <Badge>
            ที่มา:{" "}
            {analysis.transcriptSource === "captions"
              ? "คำบรรยาย"
              : analysis.transcriptSource === "description"
                ? "คำอธิบาย"
                : "ไม่มี"}
          </Badge>
        </div>
        {analysis.notice && (
          <p className="rounded-lg bg-amber-400/10 px-3 py-2 text-xs text-amber-200">
            {analysis.notice}
          </p>
        )}
        <Field label="โครงเนื้อหา / สคริปต์ต้นฉบับ (แก้ไขได้)">
          <TextArea
            rows={7}
            value={transcript}
            onChange={(e) => setTranscript(e.target.value)}
            placeholder="วางหรือแก้ไขสคริปต์ต้นฉบับที่นี่ เพื่อให้ AI สร้างคอนเทนต์ใหม่ได้แม่นยำขึ้น"
          />
        </Field>
      </Card>

      <Card className="flex flex-col gap-4">
        <span className="text-sm font-semibold text-white/70">ตั้งค่าคอนเทนต์ใหม่</span>
        <div className="grid grid-cols-2 gap-3">
          <Field label="ภาษา">
            <Select
              value={options.language}
              onChange={(e) =>
                setOptions({ ...options, language: e.target.value as IdeateOptions["language"] })
              }
            >
              <option value="th">ไทย</option>
              <option value="en">English</option>
            </Select>
          </Field>
          <Field label="โทน">
            <Select
              value={options.tone}
              onChange={(e) =>
                setOptions({ ...options, tone: e.target.value as IdeateOptions["tone"] })
              }
            >
              <option value="energetic">สนุก เร้าใจ</option>
              <option value="educational">ให้ความรู้</option>
              <option value="storytelling">เล่าเรื่อง</option>
              <option value="funny">ตลก</option>
              <option value="inspirational">สร้างแรงบันดาลใจ</option>
            </Select>
          </Field>
        </div>
        <Field label="กลุ่มเป้าหมาย">
          <Input
            value={options.audience}
            onChange={(e) => setOptions({ ...options, audience: e.target.value })}
          />
        </Field>
        <div className="grid grid-cols-2 gap-3">
          <Field label={`ความยาวเป้าหมาย: ${options.durationTargetSec} วิ`}>
            <input
              type="range"
              min={15}
              max={120}
              step={5}
              value={options.durationTargetSec}
              onChange={(e) =>
                setOptions({ ...options, durationTargetSec: Number(e.target.value) })
              }
              className="accent-[var(--color-gold)]"
            />
          </Field>
          <Field label="จำนวนไอเดีย">
            <Select
              value={String(options.variantCount)}
              onChange={(e) =>
                setOptions({ ...options, variantCount: Number(e.target.value) })
              }
            >
              <option value="1">1 ไอเดีย</option>
              <option value="2">2 ไอเดีย</option>
              <option value="3">3 ไอเดีย</option>
            </Select>
          </Field>
        </div>

        <div className="mt-auto flex items-center justify-between gap-3 pt-2">
          <Button variant="outline" onClick={onBack}>
            ย้อนกลับ
          </Button>
          <Button onClick={onIdeate} loading={ideating}>
            <Sparkles className="size-4" /> สร้างคอนเทนต์ใหม่ด้วย AI
          </Button>
        </div>
      </Card>
    </div>
  );
}

function StepIdeas({
  ideas,
  selectedId,
  setSelectedId,
  onBack,
  onRender,
  canRender,
}: {
  ideas: IdeateResponse;
  selectedId: string | null;
  setSelectedId: (id: string) => void;
  onBack: () => void;
  onRender: () => void;
  canRender: boolean;
}) {
  return (
    <div className="flex flex-col gap-4">
      {ideas.notice && (
        <p className="rounded-lg bg-amber-400/10 px-3 py-2 text-xs text-amber-200">
          {ideas.notice}
        </p>
      )}
      <div className="flex items-center gap-2 text-sm text-white/60">
        <Badge>
          {ideas.generatedBy === "claude" ? "สร้างโดย AI (Claude)" : "เทมเพลตตัวอย่าง"}
        </Badge>
        เลือกคอนเทนต์ที่ชอบ แล้วเรนเดอร์เป็นวิดีโอ
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        {ideas.variants.map((v) => (
          <VariantCard
            key={v.id}
            variant={v}
            selected={v.id === selectedId}
            onSelect={() => setSelectedId(v.id)}
          />
        ))}
      </div>

      <div className="flex items-center justify-between gap-3">
        <Button variant="outline" onClick={onBack}>
          ย้อนกลับ
        </Button>
        <Button onClick={onRender} disabled={!canRender}>
          <Clapperboard className="size-4" /> เรนเดอร์เป็นวิดีโอ TikTok
        </Button>
      </div>
    </div>
  );
}

function VariantCard({
  variant,
  selected,
  onSelect,
}: {
  variant: ContentVariant;
  selected: boolean;
  onSelect: () => void;
}) {
  return (
    <Card
      className={cn(
        "cursor-pointer transition-all",
        selected
          ? "border-[var(--color-gold)] ring-1 ring-[var(--color-gold)]"
          : "hover:border-white/25",
      )}
    >
      <button onClick={onSelect} className="flex w-full flex-col gap-3 text-left">
        <div className="flex items-start justify-between gap-2">
          <Badge className="border-[var(--color-gold)]/40 text-[var(--color-gold-soft)]">
            {variant.angle}
          </Badge>
          <span
            className={cn(
              "grid size-5 place-items-center rounded-full border",
              selected
                ? "border-[var(--color-gold)] bg-[var(--color-gold)] text-[#1a1505]"
                : "border-white/30",
            )}
          >
            {selected && <CheckCircle2 className="size-4" />}
          </span>
        </div>
        <div>
          <div className="text-xs uppercase tracking-wide text-white/40">Hook</div>
          <div className="font-bold leading-snug">{variant.hook}</div>
        </div>
        <div className="text-sm text-white/70">
          <span className="font-semibold text-white">{variant.title}</span>
        </div>

        <div className="rounded-xl border border-white/10 bg-black/20 p-3">
          <div className="mb-1 text-xs font-semibold text-white/50">
            สคริปต์ ({variant.beats.length} ช่วง)
          </div>
          <ul className="flex flex-col gap-1.5 text-xs text-white/70">
            {variant.beats.map((b, i) => (
              <li key={i} className="flex gap-2">
                <span className="shrink-0 font-mono text-white/40">
                  {b.startSec}-{b.endSec}s
                </span>
                <span>
                  <span className="font-semibold text-white/90">{b.onScreenText}</span>{" "}
                  — {b.voiceover}
                </span>
              </li>
            ))}
          </ul>
        </div>

        <p className="text-sm text-white/65">{variant.caption}</p>
        <div className="flex flex-wrap gap-1.5">
          {variant.hashtags.map((h) => (
            <span
              key={h}
              className="inline-flex items-center gap-0.5 rounded-md bg-white/5 px-1.5 py-0.5 text-xs text-white/60"
            >
              <Hash className="size-3" />
              {h}
            </span>
          ))}
        </div>
        <div className="text-xs text-white/45">
          🎵 {variant.musicMood} · 📣 {variant.cta}
        </div>
      </button>
    </Card>
  );
}

function StepRender({
  job,
  onBack,
  onReset,
}: {
  job: RenderJob | null;
  onBack: () => void;
  onReset: () => void;
}) {
  const done = job?.status === "done";
  const failed = job?.status === "error";
  const progress = job?.progress ?? 0;

  return (
    <Card className="flex flex-col items-center gap-5 py-10 text-center">
      {!done && !failed && (
        <>
          <Spinner className="size-8 text-[var(--color-gold)]" />
          <div>
            <div className="text-lg font-bold">กำลังสร้างคอนเทนต์…</div>
            <div className="text-sm text-white/60">
              {job?.message ?? "เริ่มงานเรนเดอร์"}
            </div>
          </div>
        </>
      )}

      {done && (
        <>
          <CheckCircle2 className="size-12 text-emerald-400" />
          <div>
            <div className="text-lg font-bold">เสร็จแล้ว!</div>
            <div className="text-sm text-white/60">{job?.message}</div>
          </div>
        </>
      )}

      {failed && (
        <>
          <AlertTriangle className="size-12 text-red-400" />
          <div className="text-lg font-bold">เรนเดอร์ไม่สำเร็จ</div>
          <div className="text-sm text-white/60">{job?.message}</div>
        </>
      )}

      <div className="h-2 w-full max-w-md overflow-hidden rounded-full bg-white/10">
        <div
          className="h-full rounded-full bg-[var(--color-gold)] transition-all"
          style={{ width: `${progress}%` }}
        />
      </div>

      <div className="flex flex-wrap items-center justify-center gap-3">
        {done && job?.downloadUrl && (
          <a href={job.downloadUrl} download={job.downloadName ?? undefined}>
            <Button>
              <Download className="size-4" />
              ดาวน์โหลด{job.kind === "video" ? "วิดีโอ 9:16" : "ชุดคอนเทนต์"}
            </Button>
          </a>
        )}
        {(done || failed) && (
          <Button variant="outline" onClick={onReset}>
            <RotateCcw className="size-4" /> ทำคลิปใหม่
          </Button>
        )}
        {failed && (
          <Button variant="ghost" onClick={onBack}>
            ย้อนกลับ
          </Button>
        )}
      </div>

      {done && job?.kind === "video" && (
        <p className="max-w-md text-xs text-white/50">
          ไฟล์เป็น MP4 อัตราส่วน 9:16 พร้อมคำบรรยายฝังในวิดีโอ — เปิดแอป TikTok แล้วอัปโหลดได้ทันที
        </p>
      )}
    </Card>
  );
}

function Footer() {
  return (
    <footer className="mt-auto flex items-start gap-2 rounded-xl border border-white/10 bg-white/[0.02] px-4 py-3 text-xs text-white/45">
      <AlertTriangle className="mt-0.5 size-3.5 shrink-0" />
      <p>
        โปรดใช้กับเนื้อหาที่คุณเป็นเจ้าของหรือได้รับอนุญาตเท่านั้น และปฏิบัติตามข้อกำหนดการใช้งาน
        (Terms of Service) และลิขสิทธิ์ของแต่ละแพลตฟอร์ม เครื่องมือนี้สำหรับการสร้างสรรค์คอนเทนต์ใหม่
        (repurposing) ไม่ใช่การคัดลอกผลงานผู้อื่น
      </p>
    </footer>
  );
}
