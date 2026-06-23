import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { trpc } from "@/lib/trpc";
import { useState } from "react";
import { Loader2, Brain, CheckCircle2, ArrowRight, Play, Beaker, Network, Target } from "lucide-react";
import PhaseToolLinks from "@/components/PhaseToolLinks";
import MethodologyInfo from "@/components/MethodologyInfo";
import { toast } from "sonner";

interface Props {
  projectId: number;
  data: any;
  ideaData: any;
  onComplete: () => void;
  refetch: () => void;
}

export default function AIScreeningPhase({ projectId, data, ideaData, onComplete, refetch }: Props) {
  const [runningStep, setRunningStep] = useState<string | null>(null);

  const virtualScreeningMutation = trpc.aiScreening.runVirtualScreening.useMutation({
    onSuccess: () => {
      refetch();
      toast.success("Virtual Screening เสร็จสมบูรณ์");
      setRunningStep(null);
    },
    onError: (error) => {
      toast.error("เกิดข้อผิดพลาด: " + error.message);
      setRunningStep(null);
    },
  });

  const molecularDockingMutation = trpc.aiScreening.runMolecularDocking.useMutation({
    onSuccess: () => {
      refetch();
      toast.success("Molecular Docking เสร็จสมบูรณ์");
      setRunningStep(null);
    },
    onError: (error) => {
      toast.error("เกิดข้อผิดพลาด: " + error.message);
      setRunningStep(null);
    },
  });

  const networkPharmacologyMutation = trpc.aiScreening.runNetworkPharmacology.useMutation({
    onSuccess: () => {
      refetch();
      toast.success("Network Pharmacology เสร็จสมบูรณ์");
      setRunningStep(null);
    },
    onError: (error) => {
      toast.error("เกิดข้อผิดพลาด: " + error.message);
      setRunningStep(null);
    },
  });

  const completeMutation = trpc.aiScreening.update.useMutation({
    onSuccess: () => {
      refetch();
      toast.success("Phase 2 เสร็จสมบูรณ์");
      onComplete();
    },
    onError: (error: any) => {
      toast.error("เกิดข้อผิดพลาด: " + error.message);
    },
  });

  const runVirtualScreening = () => {
    setRunningStep("virtual");
    virtualScreeningMutation.mutate({
      projectId,
      targetCondition: ideaData?.productCategory || "general",
    });
  };

  const runMolecularDocking = () => {
    setRunningStep("docking");
    // Convert compounds to array of strings (compound names)
    const compoundNames = (data?.selectedCompounds || []).map((c: any) => 
      typeof c === 'string' ? c : c.name || c.compound || JSON.stringify(c)
    );
    molecularDockingMutation.mutate({
      projectId,
      selectedCompounds: compoundNames,
    });
  };

  const runNetworkPharmacology = () => {
    setRunningStep("network");
    // Convert compounds to array of strings (compound names)
    const compoundNames = (data?.selectedCompounds || []).map((c: any) => 
      typeof c === 'string' ? c : c.name || c.compound || JSON.stringify(c)
    );
    networkPharmacologyMutation.mutate({
      projectId,
      compounds: compoundNames,
    });
  };

  const handleComplete = () => {
    completeMutation.mutate({ projectId, isCompleted: true });
  };

  const isCompleted = data?.isCompleted;
  const hasVirtualScreening = data?.virtualScreeningResults;
  const hasMolecularDocking = data?.molecularDockingResults;
  const hasNetworkPharmacology = data?.networkPharmacologyResults;

  const progress = [hasVirtualScreening, hasMolecularDocking, hasNetworkPharmacology].filter(Boolean).length;
  const progressPercent = (progress / 3) * 100;

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-emerald-400/10">
                <Brain className="h-5 w-5 text-emerald-400" />
              </div>
              <div>
                <CardTitle>Phase 2: AI Screening & Discovery</CardTitle>
                <CardDescription>
                  คัดกรองสารด้วย AI และวิเคราะห์โมเลกุล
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
              <span className="font-medium">{progress}/3 ขั้นตอน</span>
            </div>
            <Progress value={progressPercent} />
          </div>

          {/* Methodology Info */}
          <MethodologyInfo phase={2} />

          {/* Research Tools */}
          <PhaseToolLinks phase={2} />

          {/* Steps */}
          <div className="grid gap-4">
            {/* Virtual Screening */}
            <Card className={hasVirtualScreening ? "border-emerald-400/50" : ""}>
              <CardHeader className="pb-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className={`p-2 rounded-lg ${hasVirtualScreening ? "bg-emerald-400/10" : "bg-muted"}`}>
                      <Target className={`h-4 w-4 ${hasVirtualScreening ? "text-emerald-400" : "text-muted-foreground"}`} />
                    </div>
                    <div>
                      <CardTitle className="text-base">Virtual Screening</CardTitle>
                      <CardDescription className="text-xs">
                        คัดกรองสารจากฐานข้อมูลด้วย AI
                      </CardDescription>
                    </div>
                  </div>
                  {hasVirtualScreening ? (
                    <CheckCircle2 className="h-5 w-5 text-emerald-400" />
                  ) : (
                    <Button
                      size="sm"
                      onClick={runVirtualScreening}
                      disabled={runningStep !== null || isCompleted}
                    >
                      {runningStep === "virtual" ? (
                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      ) : (
                        <Play className="mr-2 h-4 w-4" />
                      )}
                      เริ่มวิเคราะห์
                    </Button>
                  )}
                </div>
              </CardHeader>
              {hasVirtualScreening && (
                <CardContent className="pt-0">
                  <div className="bg-muted/50 rounded-lg p-4">
                    <h4 className="text-sm font-medium mb-2">สารที่คัดกรองได้:</h4>
                    <div className="flex flex-wrap gap-2">
                      {data?.selectedCompounds?.slice(0, 5).map((compound: any, i: number) => (
                        <span key={i} className="px-2 py-1 bg-primary/10 text-primary rounded text-xs">
                          {compound.name || compound}
                        </span>
                      ))}
                      {data?.selectedCompounds?.length > 5 && (
                        <span className="px-2 py-1 bg-muted text-muted-foreground rounded text-xs">
                          +{data.selectedCompounds.length - 5} more
                        </span>
                      )}
                    </div>
                  </div>
                </CardContent>
              )}
            </Card>

            {/* Molecular Docking */}
            <Card className={hasMolecularDocking ? "border-emerald-400/50" : ""}>
              <CardHeader className="pb-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className={`p-2 rounded-lg ${hasMolecularDocking ? "bg-emerald-400/10" : "bg-muted"}`}>
                      <Beaker className={`h-4 w-4 ${hasMolecularDocking ? "text-emerald-400" : "text-muted-foreground"}`} />
                    </div>
                    <div>
                      <CardTitle className="text-base">Molecular Docking</CardTitle>
                      <CardDescription className="text-xs">
                        วิเคราะห์การจับกันของโมเลกุลกับเป้าหมาย
                      </CardDescription>
                    </div>
                  </div>
                  {hasMolecularDocking ? (
                    <CheckCircle2 className="h-5 w-5 text-emerald-400" />
                  ) : (
                    <Button
                      size="sm"
                      onClick={runMolecularDocking}
                      disabled={runningStep !== null || !hasVirtualScreening || isCompleted}
                    >
                      {runningStep === "docking" ? (
                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      ) : (
                        <Play className="mr-2 h-4 w-4" />
                      )}
                      เริ่มวิเคราะห์
                    </Button>
                  )}
                </div>
              </CardHeader>
              {hasMolecularDocking && (
                <CardContent className="pt-0">
                  <div className="bg-muted/50 rounded-lg p-4">
                    <h4 className="text-sm font-medium mb-2">ผลการวิเคราะห์:</h4>
                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div>
                        <span className="text-muted-foreground">Binding Scores:</span>
                        <span className="ml-2 font-medium">
                          {data?.bindingAffinityScores?.length || 0} compounds
                        </span>
                      </div>
                    </div>
                  </div>
                </CardContent>
              )}
            </Card>

            {/* Network Pharmacology */}
            <Card className={hasNetworkPharmacology ? "border-emerald-400/50" : ""}>
              <CardHeader className="pb-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className={`p-2 rounded-lg ${hasNetworkPharmacology ? "bg-emerald-400/10" : "bg-muted"}`}>
                      <Network className={`h-4 w-4 ${hasNetworkPharmacology ? "text-emerald-400" : "text-muted-foreground"}`} />
                    </div>
                    <div>
                      <CardTitle className="text-base">Network Pharmacology</CardTitle>
                      <CardDescription className="text-xs">
                        วิเคราะห์เครือข่ายเป้าหมายและผลเสริมฤทธิ์
                      </CardDescription>
                    </div>
                  </div>
                  {hasNetworkPharmacology ? (
                    <CheckCircle2 className="h-5 w-5 text-emerald-400" />
                  ) : (
                    <Button
                      size="sm"
                      onClick={runNetworkPharmacology}
                      disabled={runningStep !== null || !hasMolecularDocking || isCompleted}
                    >
                      {runningStep === "network" ? (
                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      ) : (
                        <Play className="mr-2 h-4 w-4" />
                      )}
                      เริ่มวิเคราะห์
                    </Button>
                  )}
                </div>
              </CardHeader>
              {hasNetworkPharmacology && (
                <CardContent className="pt-0">
                  <div className="bg-muted/50 rounded-lg p-4">
                    <h4 className="text-sm font-medium mb-2">ผลเสริมฤทธิ์:</h4>
                    <div className="flex flex-wrap gap-2">
                      {data?.synergisticEffects?.slice(0, 3).map((effect: any, i: number) => (
                        <span key={i} className="px-2 py-1 bg-violet-400/10 text-violet-400 rounded text-xs">
                          {typeof effect === 'string' 
                            ? effect 
                            : effect.combination || effect.description || effect.effect || JSON.stringify(effect)}
                        </span>
                      ))}
                    </div>
                  </div>
                </CardContent>
              )}
            </Card>
          </div>

          {/* Complete Button */}
          {!isCompleted && progress === 3 && (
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
