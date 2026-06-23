import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { trpc } from "@/lib/trpc";
import { useState, useEffect } from "react";
import { Loader2, Rocket, CheckCircle2, Save, Download, PartyPopper, AlertCircle } from "lucide-react";
import PhaseToolLinks from "@/components/PhaseToolLinks";
import MethodologyInfo from "@/components/MethodologyInfo";
import { toast } from "sonner";

interface Props {
  projectId: number;
  data: any;
  project: any;
  onComplete: () => void;
  refetch: () => void;
}

export default function LaunchPhase({ projectId, data, project, onComplete, refetch }: Props) {
  const [formData, setFormData] = useState({
    productName: data?.productName || project?.name || "",
    finalFormulation: data?.finalFormulation || "",
    marketingClaims: data?.marketingClaims || "",
    targetPrice: data?.targetPrice || "",
    distributionChannels: data?.distributionChannels || "",
    launchDate: data?.launchDate || "",
    notes: data?.notes || "",
  });

  useEffect(() => {
    if (data) {
      setFormData({
        productName: data.productName || project?.name || "",
        finalFormulation: data.finalFormulation || "",
        marketingClaims: data.marketingClaims || "",
        targetPrice: data.targetPrice || "",
        distributionChannels: data.distributionChannels || "",
        launchDate: data.launchDate || "",
        notes: data.notes || "",
      });
    }
  }, [data, project]);

  const updateMutation = trpc.launch.update.useMutation({
    onSuccess: () => {
      refetch();
      toast.success("บันทึกข้อมูลเรียบร้อยแล้ว");
    },
    onError: (error) => {
      toast.error("เกิดข้อผิดพลาด: " + error.message);
    },
  });

  const completeMutation = trpc.launch.update.useMutation({
    onSuccess: () => {
      refetch();
      toast.success("โปรเจกต์เสร็จสมบูรณ์! พร้อมเปิดตัวผลิตภัณฑ์");
      onComplete();
    },
    onError: (error: any) => {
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
    completeMutation.mutate({
      projectId,
      ...formData,
      isCompleted: true,
    });
  };

  const isCompleted = data?.isCompleted;

  return (
    <div className="space-y-6">
      {/* Completion Banner */}
      {isCompleted && (
        <Card className="bg-gradient-to-r from-emerald-400/10 via-primary/10 to-violet-400/10 border-emerald-400/30">
          <CardContent className="pt-6">
            <div className="flex items-center gap-4">
              <div className="p-3 rounded-full bg-emerald-400/20">
                <PartyPopper className="h-8 w-8 text-emerald-400" />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-emerald-400">
                  โปรเจกต์เสร็จสมบูรณ์!
                </h3>
                <p className="text-sm text-muted-foreground">
                  ผลิตภัณฑ์พร้อมสำหรับการเปิดตัวแล้ว
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-emerald-400/10">
                <Rocket className="h-5 w-5 text-emerald-400" />
              </div>
              <div>
                <CardTitle>Phase 7: Launch</CardTitle>
                <CardDescription>
                  สรุปข้อมูลผลิตภัณฑ์และเตรียมพร้อมเปิดตัว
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
          {/* Methodology Info */}
          <MethodologyInfo phase={7} />

          {/* Research Tools */}
          <PhaseToolLinks phase={7} />

          {/* Warning about claims */}
          <Card className="bg-amber-400/5 border-amber-400/20">
            <CardContent className="pt-4 pb-4">
              <div className="flex items-start gap-3">
                <AlertCircle className="h-5 w-5 text-amber-400 shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-medium text-amber-400">ข้อควรระวัง</h4>
                  <p className="text-sm text-muted-foreground mt-1">
                    การกล่าวอ้างสรรพคุณต้องอยู่ในขอบเขตที่ อย. อนุญาต 
                    ห้าม Overclaim หรือกล่าวอ้างเกินจริง
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Product Name */}
          <div className="space-y-2">
            <Label>ชื่อผลิตภัณฑ์</Label>
            <Input
              placeholder="ชื่อผลิตภัณฑ์สำหรับจำหน่าย"
              value={formData.productName}
              onChange={(e) => setFormData({ ...formData, productName: e.target.value })}
              disabled={isCompleted}
            />
          </div>

          {/* Final Formulation */}
          <div className="space-y-2">
            <Label>สูตรผลิตภัณฑ์สุดท้าย</Label>
            <Textarea
              placeholder="รายละเอียดสูตรและส่วนประกอบ"
              value={formData.finalFormulation}
              onChange={(e) => setFormData({ ...formData, finalFormulation: e.target.value })}
              disabled={isCompleted}
              rows={4}
            />
          </div>

          {/* Marketing Claims */}
          <div className="space-y-2">
            <Label>ข้อความทางการตลาด (ที่ได้รับอนุญาต)</Label>
            <Textarea
              placeholder="ข้อความที่จะใช้ในการโฆษณา (ต้องไม่ Overclaim)"
              value={formData.marketingClaims}
              onChange={(e) => setFormData({ ...formData, marketingClaims: e.target.value })}
              disabled={isCompleted}
              rows={3}
            />
          </div>

          {/* Target Price */}
          <div className="space-y-2">
            <Label>ราคาเป้าหมาย</Label>
            <Input
              placeholder="เช่น 590 บาท / กล่อง"
              value={formData.targetPrice}
              onChange={(e) => setFormData({ ...formData, targetPrice: e.target.value })}
              disabled={isCompleted}
            />
          </div>

          {/* Distribution Channels */}
          <div className="space-y-2">
            <Label>ช่องทางจำหน่าย</Label>
            <Textarea
              placeholder="เช่น ร้านขายยา, ออนไลน์, ห้างสรรพสินค้า"
              value={formData.distributionChannels}
              onChange={(e) => setFormData({ ...formData, distributionChannels: e.target.value })}
              disabled={isCompleted}
              rows={2}
            />
          </div>

          {/* Launch Date */}
          <div className="space-y-2">
            <Label>วันที่เปิดตัว (โดยประมาณ)</Label>
            <Input
              type="date"
              value={formData.launchDate}
              onChange={(e) => setFormData({ ...formData, launchDate: e.target.value })}
              disabled={isCompleted}
            />
          </div>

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
                disabled={completeMutation.isPending || !formData.productName}
                className="bg-emerald-500 hover:bg-emerald-600"
              >
                {completeMutation.isPending ? (
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                ) : (
                  <>
                    <Rocket className="mr-2 h-4 w-4" />
                    เสร็จสิ้นโปรเจกต์
                  </>
                )}
              </Button>
            </div>
          )}

          {/* Export Report */}
          {isCompleted && (
            <div className="pt-4 border-t">
              <Button variant="outline" className="w-full">
                <Download className="mr-2 h-4 w-4" />
                ส่งออกรายงานสรุปโปรเจกต์
              </Button>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
