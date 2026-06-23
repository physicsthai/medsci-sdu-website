import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { trpc } from "@/lib/trpc";
import { useState } from "react";
import { Loader2, Scale, CheckCircle2, ArrowRight, Play, AlertTriangle, FileCheck, Info } from "lucide-react";
import PhaseToolLinks from "@/components/PhaseToolLinks";
import MethodologyInfo from "@/components/MethodologyInfo";
import { toast } from "sonner";

interface Props {
  projectId: number;
  data: any;
  screeningData: any;
  onComplete: () => void;
  refetch: () => void;
}

export default function RegulatoryCheckPhase({ projectId, data, screeningData, onComplete, refetch }: Props) {
  const [running, setRunning] = useState(false);

  const checkMutation = trpc.regulatoryCheck.runRegulatoryAnalysis.useMutation({
    onSuccess: () => {
      refetch();
      toast.success("Regulatory Check เสร็จสมบูรณ์");
      setRunning(false);
    },
    onError: (error: any) => {
      toast.error("เกิดข้อผิดพลาด: " + error.message);
      setRunning(false);
    },
  });

  const completeMutation = trpc.regulatoryCheck.update.useMutation({
    onSuccess: () => {
      refetch();
      toast.success("Phase 6 เสร็จสมบูรณ์");
      onComplete();
    },
    onError: (error: any) => {
      toast.error("เกิดข้อผิดพลาด: " + error.message);
    },
  });

  const runCheck = () => {
    setRunning(true);
    checkMutation.mutate({
      projectId,
      compounds: screeningData?.selectedCompounds || [],
      targetMarkets: ["Thailand"],
      intendedClaims: ["General health support"],
    });
  };

  const handleComplete = () => {
    completeMutation.mutate({ projectId, isCompleted: true });
  };

  const isCompleted = data?.isCompleted;
  const hasResults = data?.compoundType;

  const getCompoundTypeInfo = (type: string) => {
    switch (type) {
      case "existing":
        return {
          label: "สารเดิม (Existing Ingredient)",
          color: "text-emerald-400",
          bg: "bg-emerald-400/10",
          description: "สารที่มีการใช้งานแล้วในประเทศไทย สามารถดำเนินการได้ตามปกติ",
        };
      case "novel_food":
        return {
          label: "Novel Food",
          color: "text-amber-400",
          bg: "bg-amber-400/10",
          description: "สารใหม่ที่ต้องขออนุญาตพิเศษจาก อย. ก่อนจำหน่าย",
        };
      default:
        return {
          label: "ไม่ระบุ",
          color: "text-muted-foreground",
          bg: "bg-muted",
          description: "",
        };
    }
  };

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-rose-400/10">
                <Scale className="h-5 w-5 text-rose-400" />
              </div>
              <div>
                <CardTitle>Phase 6: Regulatory Check</CardTitle>
                <CardDescription>
                  ตรวจสอบข้อกำหนดและเตรียมเอกสารสำหรับ อย.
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
          <MethodologyInfo phase={6} />

          {/* Research Tools */}
          <PhaseToolLinks phase={6} />

          {/* Run Check */}
          {!hasResults && (
            <Card className="border-dashed">
              <CardContent className="pt-6">
                <div className="text-center">
                  <Scale className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
                  <h3 className="font-medium mb-2">ตรวจสอบข้อกำหนด อย.</h3>
                  <p className="text-sm text-muted-foreground mb-4">
                    วิเคราะห์ประเภทสารและข้อกำหนดที่เกี่ยวข้อง
                  </p>
                  <Button onClick={runCheck} disabled={running || isCompleted}>
                    {running ? (
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    ) : (
                      <Play className="mr-2 h-4 w-4" />
                    )}
                    เริ่มตรวจสอบ
                  </Button>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Results */}
          {hasResults && (
            <>
              {/* Compound Type */}
              <Card className={getCompoundTypeInfo(data.compoundType).bg}>
                <CardContent className="pt-6">
                  <div className="flex items-start gap-4">
                    <div className={`p-3 rounded-lg ${getCompoundTypeInfo(data.compoundType).bg}`}>
                      {data.compoundType === "novel_food" ? (
                        <AlertTriangle className={`h-6 w-6 ${getCompoundTypeInfo(data.compoundType).color}`} />
                      ) : (
                        <CheckCircle2 className={`h-6 w-6 ${getCompoundTypeInfo(data.compoundType).color}`} />
                      )}
                    </div>
                    <div>
                      <h3 className={`font-semibold ${getCompoundTypeInfo(data.compoundType).color}`}>
                        {getCompoundTypeInfo(data.compoundType).label}
                      </h3>
                      <p className="text-sm text-muted-foreground mt-1">
                        {getCompoundTypeInfo(data.compoundType).description}
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Compound Classification */}
              {data.compoundClassification && (
                <Card>
                  <CardHeader className="pb-3">
                    <CardTitle className="text-base flex items-center gap-2">
                      <Info className="h-4 w-4" />
                      การจำแนกประเภทสาร
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      {(Array.isArray(data.compoundClassification) 
                        ? data.compoundClassification 
                        : [data.compoundClassification]
                      ).map((item: any, i: number) => (
                        <div key={i} className="p-3 bg-muted/50 rounded-lg">
                          <div className="flex items-center justify-between">
                            <span className="font-medium">{item.compound || item.name || `สาร ${i + 1}`}</span>
                            <span className={`px-2 py-1 rounded text-xs ${
                              item.novelFoodStatus 
                                ? "bg-amber-400/10 text-amber-400" 
                                : "bg-emerald-400/10 text-emerald-400"
                            }`}>
                              {item.novelFoodStatus ? "Novel Food" : "Existing"}
                            </span>
                          </div>
                          {item.regulatoryStatus && (
                            <p className="text-sm text-muted-foreground mt-1">
                              {item.regulatoryStatus}
                            </p>
                          )}
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              )}

              {/* Registration Requirements */}
              {data.registrationRequirements && (
                <Card>
                  <CardHeader className="pb-3">
                    <CardTitle className="text-base flex items-center gap-2">
                      <FileCheck className="h-4 w-4" />
                      ข้อกำหนดการขึ้นทะเบียน
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-2">
                      {(Array.isArray(data.registrationRequirements)
                        ? data.registrationRequirements
                        : [data.registrationRequirements]
                      ).map((req: any, i: number) => (
                        <div key={i} className="flex items-start gap-2">
                          <CheckCircle2 className="h-4 w-4 text-primary mt-0.5 shrink-0" />
                          <span className="text-sm">
                            {typeof req === 'string' ? req : req.requirement || req.description}
                          </span>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              )}

              {/* Required Documents */}
              {data.requiredDocuments && (
                <Card>
                  <CardHeader className="pb-3">
                    <CardTitle className="text-base">เอกสารที่ต้องเตรียม</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      {(Array.isArray(data.requiredDocuments)
                        ? data.requiredDocuments
                        : [data.requiredDocuments]
                      ).map((doc: any, i: number) => (
                        <div key={i} className="p-3 bg-muted/50 rounded-lg flex items-center gap-2">
                          <FileCheck className="h-4 w-4 text-muted-foreground shrink-0" />
                          <span className="text-sm">
                            {typeof doc === 'string' ? doc : doc.name || doc.document}
                          </span>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              )}

              {/* Approval Pathway */}
              {data.approvalPathway && (
                <Card className="bg-primary/5 border-primary/20">
                  <CardContent className="pt-6">
                    <h4 className="font-medium mb-2">แนวทางการขออนุญาต</h4>
                    <p className="text-sm text-muted-foreground">
                      {typeof data.approvalPathway === 'string'
                        ? data.approvalPathway
                        : data.approvalPathway.description || JSON.stringify(data.approvalPathway)}
                    </p>
                    {data.estimatedTimeline && (
                      <div className="mt-3 pt-3 border-t border-primary/20">
                        <span className="text-xs text-muted-foreground">ระยะเวลาโดยประมาณ: </span>
                        <span className="text-sm font-medium text-primary">
                          {data.estimatedTimeline}
                        </span>
                      </div>
                    )}
                  </CardContent>
                </Card>
              )}
            </>
          )}

          {/* Complete Button */}
          {!isCompleted && hasResults && (
            <div className="flex justify-end pt-4 border-t">
              <Button onClick={handleComplete} disabled={completeMutation.isPending}>
                {completeMutation.isPending ? (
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
