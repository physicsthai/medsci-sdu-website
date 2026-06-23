import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { trpc } from "@/lib/trpc";
import { useState, useEffect } from "react";
import { Loader2, Save, CheckCircle2, Sparkles, ArrowRight } from "lucide-react";
import PhaseToolLinks from "@/components/PhaseToolLinks";
import MethodologyInfo from "@/components/MethodologyInfo";
import { toast } from "sonner";

const productCategories = [
  { value: "sleep", label: "นอนหลับ (Sleep)" },
  { value: "skin", label: "ผิวพรรณ (Skin)" },
  { value: "weight_loss", label: "ลดน้ำหนัก (Weight Loss)" },
  { value: "energy", label: "พลังงาน (Energy)" },
  { value: "immunity", label: "ภูมิคุ้มกัน (Immunity)" },
  { value: "digestion", label: "ระบบย่อยอาหาร (Digestion)" },
  { value: "cognitive", label: "สมองและความจำ (Cognitive)" },
  { value: "joint_health", label: "ข้อต่อและกระดูก (Joint Health)" },
  { value: "heart_health", label: "หัวใจและหลอดเลือด (Heart Health)" },
  { value: "other", label: "อื่นๆ (Other)" },
];

interface Props {
  projectId: number;
  data: any;
  onComplete: () => void;
  refetch: () => void;
}

export default function IdeaGenerationPhase({ projectId, data, onComplete, refetch }: Props) {
  const [formData, setFormData] = useState({
    productCategory: data?.productCategory || "other",
    targetAudience: data?.targetAudience || "",
    problemStatement: data?.problemStatement || "",
    desiredOutcome: data?.desiredOutcome || "",
    marketResearch: data?.marketResearch || "",
    competitorAnalysis: data?.competitorAnalysis || "",
    initialBudget: data?.initialBudget || "",
    notes: data?.notes || "",
  });

  useEffect(() => {
    if (data) {
      setFormData({
        productCategory: data.productCategory || "other",
        targetAudience: data.targetAudience || "",
        problemStatement: data.problemStatement || "",
        desiredOutcome: data.desiredOutcome || "",
        marketResearch: data.marketResearch || "",
        competitorAnalysis: data.competitorAnalysis || "",
        initialBudget: data.initialBudget || "",
        notes: data.notes || "",
      });
    }
  }, [data]);

  const updateMutation = trpc.ideaGeneration.update.useMutation({
    onSuccess: () => {
      refetch();
      toast.success("บันทึกข้อมูลเรียบร้อยแล้ว");
    },
    onError: (error) => {
      toast.error("เกิดข้อผิดพลาด: " + error.message);
    },
  });

  const handleSave = () => {
    updateMutation.mutate({
      projectId,
      ...formData,
    });
  };

  const handleComplete = () => {
    updateMutation.mutate({
      projectId,
      ...formData,
      isCompleted: true,
    }, {
      onSuccess: () => {
        refetch();
        toast.success("Phase 1 เสร็จสมบูรณ์");
        onComplete();
      },
    });
  };

  const isCompleted = data?.isCompleted;

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-purple-400/10">
                <Sparkles className="h-5 w-5 text-purple-400" />
              </div>
              <div>
                <CardTitle>Phase 1: Idea Generation</CardTitle>
                <CardDescription>
                  กำหนดเป้าหมายและรายละเอียดของผลิตภัณฑ์
                </CardDescription>
              </div>
            </div>
            {isCompleted && (
              <div className="flex items-center gap-2 text-emerald-400">
                <CheckCircle2 className="h-5 w-5" />
                <span className="text-sm font-medium">เสร็จสมบูรณ์</span>
              </div>
            )}
          </div>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Product Category */}
          <div className="space-y-2">
            <Label>หมวดหมู่ผลิตภัณฑ์ *</Label>
            <Select
              value={formData.productCategory}
              onValueChange={(value) => setFormData({ ...formData, productCategory: value })}
              disabled={isCompleted}
            >
              <SelectTrigger>
                <SelectValue placeholder="เลือกหมวดหมู่" />
              </SelectTrigger>
              <SelectContent>
                {productCategories.map((cat) => (
                  <SelectItem key={cat.value} value={cat.value}>
                    {cat.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Target Audience */}
          <div className="space-y-2">
            <Label>กลุ่มเป้าหมาย</Label>
            <Textarea
              placeholder="เช่น ผู้ใหญ่วัยทำงานอายุ 25-45 ปี ที่มีปัญหานอนไม่หลับ"
              value={formData.targetAudience}
              onChange={(e) => setFormData({ ...formData, targetAudience: e.target.value })}
              disabled={isCompleted}
              rows={2}
            />
          </div>

          {/* Problem Statement */}
          <div className="space-y-2">
            <Label>ปัญหาที่ต้องการแก้ไข</Label>
            <Textarea
              placeholder="อธิบายปัญหาที่ผลิตภัณฑ์จะช่วยแก้ไข"
              value={formData.problemStatement}
              onChange={(e) => setFormData({ ...formData, problemStatement: e.target.value })}
              disabled={isCompleted}
              rows={3}
            />
          </div>

          {/* Desired Outcome */}
          <div className="space-y-2">
            <Label>ผลลัพธ์ที่คาดหวัง</Label>
            <Textarea
              placeholder="ผลลัพธ์ที่ต้องการให้เกิดขึ้นหลังใช้ผลิตภัณฑ์"
              value={formData.desiredOutcome}
              onChange={(e) => setFormData({ ...formData, desiredOutcome: e.target.value })}
              disabled={isCompleted}
              rows={3}
            />
          </div>

          {/* Market Research */}
          <div className="space-y-2">
            <Label>การวิจัยตลาด</Label>
            <Textarea
              placeholder="ข้อมูลเกี่ยวกับตลาดและแนวโน้ม"
              value={formData.marketResearch}
              onChange={(e) => setFormData({ ...formData, marketResearch: e.target.value })}
              disabled={isCompleted}
              rows={3}
            />
          </div>

          {/* Competitor Analysis */}
          <div className="space-y-2">
            <Label>การวิเคราะห์คู่แข่ง</Label>
            <Textarea
              placeholder="ผลิตภัณฑ์คู่แข่งในตลาดและจุดแตกต่าง"
              value={formData.competitorAnalysis}
              onChange={(e) => setFormData({ ...formData, competitorAnalysis: e.target.value })}
              disabled={isCompleted}
              rows={3}
            />
          </div>

          {/* Initial Budget */}
          <div className="space-y-2">
            <Label>งบประมาณเบื้องต้น</Label>
            <Input
              placeholder="เช่น 500,000 - 1,000,000 บาท"
              value={formData.initialBudget}
              onChange={(e) => setFormData({ ...formData, initialBudget: e.target.value })}
              disabled={isCompleted}
            />
          </div>

          {/* Methodology Info */}
          <MethodologyInfo phase={1} />

          {/* Research Tools */}
          <PhaseToolLinks phase={1} />

          {/* Notes */}
          <div className="space-y-2">
            <Label>หมายเหตุเพิ่มเติม</Label>
            <Textarea
              placeholder="ข้อมูลอื่นๆ ที่เกี่ยวข้อง"
              value={formData.notes}
              onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
              disabled={isCompleted}
              rows={3}
            />
          </div>

          {/* Actions */}
          {!isCompleted && (
            <div className="flex gap-4 pt-4 border-t">
              <Button
                variant="outline"
                onClick={handleSave}
                disabled={updateMutation.isPending}
              >
                {updateMutation.isPending ? (
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                ) : (
                  <Save className="mr-2 h-4 w-4" />
                )}
                บันทึก
              </Button>
              <Button
                onClick={handleComplete}
                disabled={updateMutation.isPending || !formData.productCategory}
              >
                {updateMutation.isPending ? (
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                ) : (
                  <>
                    เสร็จสิ้น Phase นี้
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </>
                )}
              </Button>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
