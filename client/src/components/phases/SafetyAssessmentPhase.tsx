import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { trpc } from "@/lib/trpc";
import { useState } from "react";
import { Loader2, Shield, CheckCircle2, ArrowRight, Play, AlertTriangle, Activity } from "lucide-react";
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

export default function SafetyAssessmentPhase({ projectId, data, screeningData, onComplete, refetch }: Props) {
  const [runningStep, setRunningStep] = useState<string | null>(null);

  const qsarMutation = trpc.safetyAssessment.runQSARAnalysis.useMutation({
    onSuccess: () => {
      refetch();
      toast.success("QSAR Analysis เสร็จสมบูรณ์");
      setRunningStep(null);
    },
    onError: (error: any) => {
      toast.error("เกิดข้อผิดพลาด: " + error.message);
      setRunningStep(null);
    },
  });

  const admetMutation = trpc.safetyAssessment.runADMETPrediction.useMutation({
    onSuccess: () => {
      refetch();
      toast.success("ADMET Prediction เสร็จสมบูรณ์");
      setRunningStep(null);
    },
    onError: (error: any) => {
      toast.error("เกิดข้อผิดพลาด: " + error.message);
      setRunningStep(null);
    },
  });

  const completeMutation = trpc.safetyAssessment.update.useMutation({
    onSuccess: () => {
      refetch();
      toast.success("Phase 3 เสร็จสมบูรณ์");
      onComplete();
    },
    onError: (error: any) => {
      toast.error("เกิดข้อผิดพลาด: " + error.message);
    },
  });

  const runQSAR = () => {
    setRunningStep("qsar");
    // แปลง selectedCompounds เป็น array of strings
    const compounds = (screeningData?.selectedCompounds || []).map((c: any) => 
      typeof c === 'string' ? c : (c.name || c.compound || String(c))
    );
    qsarMutation.mutate({
      projectId,
      compounds,
    });
  };

  const runADMET = () => {
    setRunningStep("admet");
    // แปลง selectedCompounds เป็น array of strings
    const compounds = (screeningData?.selectedCompounds || []).map((c: any) => 
      typeof c === 'string' ? c : (c.name || c.compound || String(c))
    );
    admetMutation.mutate({
      projectId,
      compounds,
    });
  };

  const handleComplete = () => {
    completeMutation.mutate({ projectId, isCompleted: true });
  };

  const isCompleted = data?.isCompleted;
  const hasQSAR = data?.qsarResults;
  const hasADMET = data?.admetPredictions;

  const progress = [hasQSAR, hasADMET].filter(Boolean).length;
  const progressPercent = (progress / 2) * 100;

  const getRiskLevel = (level: string) => {
    switch (level?.toLowerCase()) {
      case "low":
        return { color: "text-emerald-400", bg: "bg-emerald-400/10", label: "ความเสี่ยงต่ำ" };
      case "medium":
        return { color: "text-amber-400", bg: "bg-amber-400/10", label: "ความเสี่ยงปานกลาง" };
      case "high":
        return { color: "text-rose-400", bg: "bg-rose-400/10", label: "ความเสี่ยงสูง" };
      default:
        return { color: "text-muted-foreground", bg: "bg-muted", label: "ไม่ระบุ" };
    }
  };

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-amber-400/10">
                <Shield className="h-5 w-5 text-amber-400" />
              </div>
              <div>
                <CardTitle>Phase 3: Safety & Toxicity Assessment</CardTitle>
                <CardDescription>
                  ประเมินความปลอดภัยและความเป็นพิษของสาร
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
          {/* Progress */}
          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">ความคืบหน้า</span>
              <span className="font-medium">{progress}/2 ขั้นตอน</span>
            </div>
            <Progress value={progressPercent} />
          </div>

          {/* Methodology Info */}
          <MethodologyInfo phase={3} />

          {/* Research Tools */}
          <PhaseToolLinks phase={3} />

          {/* Steps */}
          <div className="grid gap-4">
            {/* QSAR Analysis */}
            <Card className={hasQSAR ? "border-emerald-400/50" : ""}>
              <CardHeader className="pb-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className={`p-2 rounded-lg ${hasQSAR ? "bg-emerald-400/10" : "bg-muted"}`}>
                      <AlertTriangle className={`h-4 w-4 ${hasQSAR ? "text-emerald-400" : "text-muted-foreground"}`} />
                    </div>
                    <div>
                      <CardTitle className="text-base">QSAR Model Analysis</CardTitle>
                      <CardDescription className="text-xs">
                        ทำนายความเป็นพิษจากโครงสร้างโมเลกุล
                      </CardDescription>
                    </div>
                  </div>
                  {hasQSAR ? (
                    <CheckCircle2 className="h-5 w-5 text-emerald-400" />
                  ) : (
                    <Button
                      size="sm"
                      onClick={runQSAR}
                      disabled={runningStep !== null || isCompleted}
                    >
                      {runningStep === "qsar" ? (
                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      ) : (
                        <Play className="mr-2 h-4 w-4" />
                      )}
                      เริ่มวิเคราะห์
                    </Button>
                  )}
                </div>
              </CardHeader>
              {hasQSAR && (
                <CardContent className="pt-0">
                  <div className="bg-muted/50 rounded-lg p-4 space-y-3">
                    <h4 className="text-sm font-medium">ผลการประเมินความเป็นพิษ:</h4>
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                      {data?.toxicityPredictions?.slice(0, 6).map((pred: any, i: number) => {
                        const risk = getRiskLevel(pred.toxicityLevel || pred.riskLevel);
                        return (
                          <div key={i} className="p-2 bg-background rounded border">
                            <div className="text-xs text-muted-foreground">{pred.compound || pred.name}</div>
                            <div className={`text-sm font-medium ${risk.color}`}>
                              {risk.label}
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </CardContent>
              )}
            </Card>

            {/* ADMET Prediction */}
            <Card className={hasADMET ? "border-emerald-400/50" : ""}>
              <CardHeader className="pb-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className={`p-2 rounded-lg ${hasADMET ? "bg-emerald-400/10" : "bg-muted"}`}>
                      <Activity className={`h-4 w-4 ${hasADMET ? "text-emerald-400" : "text-muted-foreground"}`} />
                    </div>
                    <div>
                      <CardTitle className="text-base">ADMET Prediction</CardTitle>
                      <CardDescription className="text-xs">
                        ทำนาย Absorption, Distribution, Metabolism, Excretion, Toxicity
                      </CardDescription>
                    </div>
                  </div>
                  {hasADMET ? (
                    <CheckCircle2 className="h-5 w-5 text-emerald-400" />
                  ) : (
                    <Button
                      size="sm"
                      onClick={runADMET}
                      disabled={runningStep !== null || !hasQSAR || isCompleted}
                    >
                      {runningStep === "admet" ? (
                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      ) : (
                        <Play className="mr-2 h-4 w-4" />
                      )}
                      เริ่มวิเคราะห์
                    </Button>
                  )}
                </div>
              </CardHeader>
              {hasADMET && (
                <CardContent className="pt-0">
                  <div className="bg-muted/50 rounded-lg p-4 space-y-3">
                    <h4 className="text-sm font-medium">ผล ADMET:</h4>
                    <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
                      <div className="p-2 bg-background rounded border text-center">
                        <div className="text-xs text-muted-foreground">Absorption</div>
                        <div className="text-sm font-medium text-primary">
                          {data?.absorptionPrediction?.score || "N/A"}
                        </div>
                      </div>
                      <div className="p-2 bg-background rounded border text-center">
                        <div className="text-xs text-muted-foreground">Distribution</div>
                        <div className="text-sm font-medium text-primary">
                          {data?.distributionPrediction?.score || "N/A"}
                        </div>
                      </div>
                      <div className="p-2 bg-background rounded border text-center">
                        <div className="text-xs text-muted-foreground">Metabolism</div>
                        <div className="text-sm font-medium text-primary">
                          {data?.metabolismPrediction?.score || "N/A"}
                        </div>
                      </div>
                      <div className="p-2 bg-background rounded border text-center">
                        <div className="text-xs text-muted-foreground">Excretion</div>
                        <div className="text-sm font-medium text-primary">
                          {data?.excretionPrediction?.score || "N/A"}
                        </div>
                      </div>
                      <div className="p-2 bg-background rounded border text-center">
                        <div className="text-xs text-muted-foreground">Toxicity</div>
                        <div className="text-sm font-medium text-primary">
                          {data?.toxicityPrediction?.score || "N/A"}
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              )}
            </Card>
          </div>

          {/* Overall Risk Assessment */}
          {data?.overallRiskLevel && (
            <Card className="bg-muted/30">
              <CardContent className="pt-6">
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="font-medium">ระดับความเสี่ยงโดยรวม</h4>
                    <p className="text-sm text-muted-foreground">
                      จากการประเมินทั้งหมด
                    </p>
                  </div>
                  <div className={`px-4 py-2 rounded-lg ${getRiskLevel(data.overallRiskLevel).bg}`}>
                    <span className={`font-medium ${getRiskLevel(data.overallRiskLevel).color}`}>
                      {getRiskLevel(data.overallRiskLevel).label}
                    </span>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Complete Button */}
          {!isCompleted && progress === 2 && (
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
