import { useState, useMemo } from "react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { trpc } from "@/lib/trpc";
import { toast } from "sonner";
import {
  FileDown,
  Loader2,
  CheckCircle2,
  AlertCircle,
  FileText,
  ExternalLink,
} from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";

const PHASE_OPTIONS = [
  { key: "ai_screening", label: "AI Screening & Discovery", labelTh: "การคัดกรองด้วย AI" },
  { key: "safety_assessment", label: "Safety Assessment", labelTh: "การประเมินความปลอดภัย" },
  { key: "optimization", label: "In Silico Optimization", labelTh: "การปรับปรุงสูตร" },
  { key: "substantiation", label: "Evidence Substantiation", labelTh: "การยืนยันหลักฐาน" },
  { key: "regulatory_check", label: "Regulatory Compliance", labelTh: "การตรวจสอบกฎระเบียบ" },
  { key: "launch", label: "Product Launch", labelTh: "การเปิดตัวผลิตภัณฑ์" },
];

interface ExportReportDialogProps {
  projectId: number;
  projectName: string;
}

export default function ExportReportDialog({ projectId, projectName }: ExportReportDialogProps) {
  const [open, setOpen] = useState(false);
  const [language, setLanguage] = useState<"th" | "en">("th");
  const [authorName, setAuthorName] = useState("");
  const [institution, setInstitution] = useState("");
  const [selectedPhases, setSelectedPhases] = useState<string[]>(
    PHASE_OPTIONS.map((p) => p.key)
  );
  const [generatedUrl, setGeneratedUrl] = useState<string | null>(null);

  const { data: preview, isLoading: previewLoading } = trpc.export.getReportPreview.useQuery(
    { projectId },
    { enabled: open }
  );

  const generateMutation = trpc.export.generateReport.useMutation({
    onSuccess: (data) => {
      setGeneratedUrl(data.url);
      toast.success(
        language === "th"
          ? "สร้างรายงาน IMRAD เรียบร้อยแล้ว"
          : "IMRAD report generated successfully"
      );
    },
    onError: (error) => {
      toast.error("เกิดข้อผิดพลาด: " + error.message);
    },
  });

  const completionPercent = useMemo(() => {
    if (!preview) return 0;
    return Math.round((preview.completedCount / preview.totalPhases) * 100);
  }, [preview]);

  const handleTogglePhase = (phaseKey: string) => {
    setSelectedPhases((prev) =>
      prev.includes(phaseKey)
        ? prev.filter((p) => p !== phaseKey)
        : [...prev, phaseKey]
    );
  };

  const handleSelectAll = () => {
    setSelectedPhases(PHASE_OPTIONS.map((p) => p.key));
  };

  const handleDeselectAll = () => {
    setSelectedPhases([]);
  };

  const handleGenerate = () => {
    setGeneratedUrl(null);
    generateMutation.mutate({
      projectId,
      language,
      includePhases: selectedPhases,
      authorName: authorName || undefined,
      institution: institution || undefined,
    });
  };

  const handleOpenReport = () => {
    if (generatedUrl) {
      window.open(generatedUrl, "_blank");
    }
  };

  const handlePrintReport = () => {
    if (generatedUrl) {
      const printWindow = window.open(generatedUrl, "_blank");
      if (printWindow) {
        printWindow.addEventListener("load", () => {
          printWindow.print();
        });
      }
    }
  };

  return (
    <Dialog open={open} onOpenChange={(v) => { setOpen(v); if (!v) setGeneratedUrl(null); }}>
      <DialogTrigger asChild>
        <Button variant="outline" className="gap-2">
          <FileDown className="h-4 w-4" />
          Export IMRAD Report
        </Button>
      </DialogTrigger>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <FileText className="h-5 w-5 text-emerald-500" />
            Export IMRAD Research Report
          </DialogTitle>
          <DialogDescription>
            สร้างรายงานวิจัยในรูปแบบ IMRAD (Introduction, Methods, Results, And Discussion)
            จากข้อมูลการวิเคราะห์ทุกเฟส
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-6 py-4">
          {/* Project Completion Status */}
          {previewLoading ? (
            <div className="flex items-center gap-2 text-muted-foreground">
              <Loader2 className="h-4 w-4 animate-spin" />
              กำลังตรวจสอบข้อมูล...
            </div>
          ) : preview ? (
            <Card>
              <CardContent className="pt-4 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium">ความสมบูรณ์ของข้อมูล</span>
                  <Badge variant={completionPercent >= 50 ? "default" : "secondary"}>
                    {preview.completedCount}/{preview.totalPhases} เฟส
                  </Badge>
                </div>
                <Progress value={completionPercent} className="h-2" />
                <div className="flex flex-wrap gap-2">
                  {PHASE_OPTIONS.map((phase) => {
                    const hasData = preview.phaseCompleteness[phase.key];
                    return (
                      <Badge
                        key={phase.key}
                        variant={hasData ? "default" : "outline"}
                        className={`text-xs ${hasData ? "bg-emerald-600" : "opacity-50"}`}
                      >
                        {hasData ? (
                          <CheckCircle2 className="h-3 w-3 mr-1" />
                        ) : (
                          <AlertCircle className="h-3 w-3 mr-1" />
                        )}
                        {language === "th" ? phase.labelTh : phase.label}
                      </Badge>
                    );
                  })}
                </div>
                {completionPercent < 30 && (
                  <p className="text-xs text-amber-500 flex items-center gap-1">
                    <AlertCircle className="h-3 w-3" />
                    ข้อมูลยังไม่ครบถ้วน - รายงานอาจมีเนื้อหาไม่สมบูรณ์
                  </p>
                )}
              </CardContent>
            </Card>
          ) : null}

          {/* Language Selection */}
          <div className="space-y-2">
            <Label>ภาษารายงาน</Label>
            <Select value={language} onValueChange={(v) => setLanguage(v as "th" | "en")}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="th">ภาษาไทย</SelectItem>
                <SelectItem value="en">English</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Author & Institution */}
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label>{language === "th" ? "ชื่อผู้วิจัย" : "Author Name"}</Label>
              <Input
                placeholder={language === "th" ? "ชื่อ-นามสกุล" : "Full Name"}
                value={authorName}
                onChange={(e) => setAuthorName(e.target.value)}
              />
            </div>
            <div className="space-y-2">
              <Label>{language === "th" ? "สถาบัน/หน่วยงาน" : "Institution"}</Label>
              <Input
                placeholder={language === "th" ? "ชื่อสถาบัน" : "Institution Name"}
                value={institution}
                onChange={(e) => setInstitution(e.target.value)}
              />
            </div>
          </div>

          {/* Phase Selection */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <Label>{language === "th" ? "เลือกเฟสที่ต้องการรวมในรายงาน" : "Select phases to include"}</Label>
              <div className="flex gap-2">
                <Button variant="ghost" size="sm" onClick={handleSelectAll} className="text-xs h-7">
                  เลือกทั้งหมด
                </Button>
                <Button variant="ghost" size="sm" onClick={handleDeselectAll} className="text-xs h-7">
                  ยกเลิกทั้งหมด
                </Button>
              </div>
            </div>
            <div className="grid grid-cols-1 gap-2">
              {PHASE_OPTIONS.map((phase) => {
                const hasData = preview?.phaseCompleteness[phase.key];
                return (
                  <div
                    key={phase.key}
                    className={`flex items-center gap-3 p-3 rounded-lg border transition-colors ${
                      selectedPhases.includes(phase.key)
                        ? "border-emerald-500/50 bg-emerald-500/5"
                        : "border-border"
                    }`}
                  >
                    <Checkbox
                      id={`phase-${phase.key}`}
                      checked={selectedPhases.includes(phase.key)}
                      onCheckedChange={() => handleTogglePhase(phase.key)}
                    />
                    <label
                      htmlFor={`phase-${phase.key}`}
                      className="flex-1 cursor-pointer text-sm"
                    >
                      {language === "th" ? phase.labelTh : phase.label}
                    </label>
                    {hasData ? (
                      <Badge variant="default" className="bg-emerald-600 text-xs">
                        มีข้อมูล
                      </Badge>
                    ) : (
                      <Badge variant="outline" className="text-xs opacity-50">
                        ยังไม่มีข้อมูล
                      </Badge>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Generated Report */}
          {generatedUrl && (
            <Card className="border-emerald-500/50 bg-emerald-500/5">
              <CardContent className="pt-4 space-y-3">
                <div className="flex items-center gap-2 text-emerald-600">
                  <CheckCircle2 className="h-5 w-5" />
                  <span className="font-medium">
                    {language === "th" ? "สร้างรายงานเรียบร้อยแล้ว" : "Report generated successfully"}
                  </span>
                </div>
                <div className="flex gap-2">
                  <Button onClick={handleOpenReport} className="gap-2">
                    <ExternalLink className="h-4 w-4" />
                    {language === "th" ? "เปิดรายงาน" : "Open Report"}
                  </Button>
                  <Button variant="outline" onClick={handlePrintReport} className="gap-2">
                    <FileDown className="h-4 w-4" />
                    {language === "th" ? "พิมพ์/บันทึก PDF" : "Print/Save as PDF"}
                  </Button>
                </div>
                <p className="text-xs text-muted-foreground">
                  {language === "th"
                    ? "เปิดรายงานในแท็บใหม่ แล้วใช้ Ctrl+P (หรือ Cmd+P) เพื่อบันทึกเป็น PDF"
                    : "Open the report in a new tab, then use Ctrl+P (or Cmd+P) to save as PDF"}
                </p>
              </CardContent>
            </Card>
          )}
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={() => setOpen(false)}>
            {language === "th" ? "ปิด" : "Close"}
          </Button>
          <Button
            onClick={handleGenerate}
            disabled={generateMutation.isPending || selectedPhases.length === 0}
            className="gap-2 bg-emerald-600 hover:bg-emerald-700"
          >
            {generateMutation.isPending ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                {language === "th" ? "กำลังสร้างรายงาน..." : "Generating..."}
              </>
            ) : (
              <>
                <FileText className="h-4 w-4" />
                {language === "th" ? "สร้างรายงาน IMRAD" : "Generate IMRAD Report"}
              </>
            )}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
