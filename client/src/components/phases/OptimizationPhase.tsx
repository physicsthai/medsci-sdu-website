import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { trpc } from "@/lib/trpc";
import { useState } from "react";
import { Loader2, FlaskConical, CheckCircle2, ArrowRight, Play, Zap, GitMerge } from "lucide-react";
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

export default function OptimizationPhase({ projectId, data, screeningData, onComplete, refetch }: Props) {
  const [runningStep, setRunningStep] = useState<string | null>(null);

  const bioavailabilityMutation = trpc.optimization.runBioavailabilityOptimization.useMutation({
    onSuccess: () => {
      refetch();
      toast.success("Bioavailability Optimization เสร็จสมบูรณ์");
      setRunningStep(null);
    },
    onError: (error: any) => {
      toast.error("เกิดข้อผิดพลาด: " + error.message);
      setRunningStep(null);
    },
  });

  const compatibilityMutation = trpc.optimization.checkCompatibility.useMutation({
    onSuccess: () => {
      refetch();
      toast.success("Compatibility Check เสร็จสมบูรณ์");
      setRunningStep(null);
    },
    onError: (error: any) => {
      toast.error("เกิดข้อผิดพลาด: " + error.message);
      setRunningStep(null);
    },
  });

  const completeMutation = trpc.optimization.update.useMutation({
    onSuccess: () => {
      refetch();
      toast.success("Phase 4 เสร็จสมบูรณ์");
      onComplete();
    },
    onError: (error: any) => {
      toast.error("เกิดข้อผิดพลาด: " + error.message);
    },
  });

  const runBioavailability = () => {
    setRunningStep("bioavailability");
    // Convert selectedCompounds to array of strings if they are objects
    const compounds = (screeningData?.selectedCompounds || []).map((c: any) => 
      typeof c === 'string' ? c : (c.name || c.compound || String(c))
    );
    bioavailabilityMutation.mutate({
      projectId,
      formula: compounds.map((c: string) => ({ compound: c, amount: "500mg" })),
    });
  };

  const runCompatibility = () => {
    setRunningStep("compatibility");
    // Convert selectedCompounds to array of strings if they are objects
    const compounds = (screeningData?.selectedCompounds || []).map((c: any) => 
      typeof c === 'string' ? c : (c.name || c.compound || String(c))
    );
    compatibilityMutation.mutate({
      projectId,
      compounds,
    });
  };

  const handleComplete = () => {
    completeMutation.mutate({ projectId, isCompleted: true });
  };

  const isCompleted = data?.isCompleted;
  const hasBioavailability = data?.bioavailabilityScore !== null && data?.bioavailabilityScore !== undefined;
  const hasCompatibility = data?.compatibilityMatrix;

  const progress = [hasBioavailability, hasCompatibility].filter(Boolean).length;
  const progressPercent = (progress / 2) * 100;

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-blue-400/10">
                <FlaskConical className="h-5 w-5 text-blue-400" />
              </div>
              <div>
                <CardTitle>Phase 4: In Silico Optimization</CardTitle>
                <CardDescription>
                  ปรับสูตรให้ดูดซึมได้ดีที่สุดและตรวจสอบความเข้ากันได้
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
          <MethodologyInfo phase={4} />

          {/* Research Tools */}
          <PhaseToolLinks phase={4} />

          {/* Steps */}
          <div className="grid gap-4">
            {/* Bioavailability Optimization */}
            <Card className={hasBioavailability ? "border-emerald-400/50" : ""}>
              <CardHeader className="pb-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className={`p-2 rounded-lg ${hasBioavailability ? "bg-emerald-400/10" : "bg-muted"}`}>
                      <Zap className={`h-4 w-4 ${hasBioavailability ? "text-emerald-400" : "text-muted-foreground"}`} />
                    </div>
                    <div>
                      <CardTitle className="text-base">Bioavailability Optimization</CardTitle>
                      <CardDescription className="text-xs">
                        ปรับสูตรให้ดูดซึมได้ดีที่สุด
                      </CardDescription>
                    </div>
                  </div>
                  {hasBioavailability ? (
                    <CheckCircle2 className="h-5 w-5 text-emerald-400" />
                  ) : (
                    <Button
                      size="sm"
                      onClick={runBioavailability}
                      disabled={runningStep !== null || isCompleted}
                    >
                      {runningStep === "bioavailability" ? (
                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      ) : (
                        <Play className="mr-2 h-4 w-4" />
                      )}
                      เริ่มวิเคราะห์
                    </Button>
                  )}
                </div>
              </CardHeader>
              {hasBioavailability && (
                <CardContent className="pt-0">
                  <div className="bg-muted/50 rounded-lg p-4 space-y-4">
                    <div className="flex items-center justify-between">
                      <h4 className="text-sm font-medium">Bioavailability Score</h4>
                      <div className="text-2xl font-bold text-primary">
                        {typeof data?.bioavailabilityScore === 'number' 
                          ? `${(data.bioavailabilityScore * 100).toFixed(0)}%`
                          : data?.bioavailabilityScore || "N/A"}
                      </div>
                    </div>
                    {data?.absorptionOptimization && (
                      <div className="space-y-2">
                        <h5 className="text-xs text-muted-foreground">คำแนะนำการปรับปรุง:</h5>
                        <div className="text-sm">
                          {typeof data.absorptionOptimization === 'string' 
                            ? data.absorptionOptimization 
                            : JSON.stringify(data.absorptionOptimization)}
                        </div>
                      </div>
                    )}
                    {data?.formulationSuggestions && (
                      <div className="space-y-2">
                        <h5 className="text-xs text-muted-foreground">รูปแบบที่แนะนำ:</h5>
                        <div className="flex flex-wrap gap-2">
                          {(Array.isArray(data.formulationSuggestions) 
                            ? data.formulationSuggestions 
                            : [data.formulationSuggestions]
                          ).slice(0, 4).map((suggestion: any, i: number) => (
                            <span key={i} className="px-2 py-1 bg-primary/10 text-primary rounded text-xs">
                              {typeof suggestion === 'string' ? suggestion : suggestion.name || suggestion.type}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                </CardContent>
              )}
            </Card>

            {/* Compatibility Check */}
            <Card className={hasCompatibility ? "border-emerald-400/50" : ""}>
              <CardHeader className="pb-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className={`p-2 rounded-lg ${hasCompatibility ? "bg-emerald-400/10" : "bg-muted"}`}>
                      <GitMerge className={`h-4 w-4 ${hasCompatibility ? "text-emerald-400" : "text-muted-foreground"}`} />
                    </div>
                    <div>
                      <CardTitle className="text-base">Compatibility Check</CardTitle>
                      <CardDescription className="text-xs">
                        ตรวจสอบความเข้ากันได้ของสารในสูตร
                      </CardDescription>
                    </div>
                  </div>
                  {hasCompatibility ? (
                    <CheckCircle2 className="h-5 w-5 text-emerald-400" />
                  ) : (
                    <Button
                      size="sm"
                      onClick={runCompatibility}
                      disabled={runningStep !== null || !hasBioavailability || isCompleted}
                    >
                      {runningStep === "compatibility" ? (
                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      ) : (
                        <Play className="mr-2 h-4 w-4" />
                      )}
                      เริ่มวิเคราะห์
                    </Button>
                  )}
                </div>
              </CardHeader>
              {hasCompatibility && (
                <CardContent className="pt-0">
                  <div className="bg-muted/50 rounded-lg p-4 space-y-4">
                    {data?.interactionWarnings && data.interactionWarnings.length > 0 ? (
                      <div className="space-y-2">
                        <h5 className="text-xs text-muted-foreground flex items-center gap-1">
                          <span className="text-amber-400">⚠</span> คำเตือนปฏิกิริยาระหว่างสาร:
                        </h5>
                        <div className="space-y-2">
                          {data.interactionWarnings.slice(0, 3).map((warning: any, i: number) => (
                            <div key={i} className="p-2 bg-amber-400/10 rounded text-sm text-amber-400">
                              {typeof warning === 'string' ? warning : warning.description || warning.message}
                            </div>
                          ))}
                        </div>
                      </div>
                    ) : (
                      <div className="flex items-center gap-2 text-emerald-400">
                        <CheckCircle2 className="h-4 w-4" />
                        <span className="text-sm">ไม่พบปฏิกิริยาที่เป็นอันตราย</span>
                      </div>
                    )}
                    {data?.optimizedFormula && (
                      <div className="space-y-2">
                        <h5 className="text-xs text-muted-foreground">สูตรที่ปรับปรุงแล้ว:</h5>
                        <div className="p-3 bg-background rounded border">
                          <pre className="text-xs overflow-x-auto">
                            {typeof data.optimizedFormula === 'string' 
                              ? data.optimizedFormula 
                              : JSON.stringify(data.optimizedFormula, null, 2)}
                          </pre>
                        </div>
                      </div>
                    )}
                  </div>
                </CardContent>
              )}
            </Card>
          </div>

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
