import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { trpc } from "@/lib/trpc";
import { useState } from "react";
import { Loader2, FileSearch, CheckCircle2, ArrowRight, Play, BookOpen, Cpu, ExternalLink } from "lucide-react";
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

export default function SubstantiationPhase({ projectId, data, screeningData, onComplete, refetch }: Props) {
  const [runningStep, setRunningStep] = useState<string | null>(null);
  const [approach, setApproach] = useState<"literature" | "digital_twins">(
    data?.approachType === "digital_twins" ? "digital_twins" : "literature"
  );

  const literatureMutation = trpc.substantiation.runLiteratureSearch.useMutation({
    onSuccess: () => {
      refetch();
      toast.success("Literature Review เสร็จสมบูรณ์");
      setRunningStep(null);
    },
    onError: (error: any) => {
      toast.error("เกิดข้อผิดพลาด: " + error.message);
      setRunningStep(null);
    },
  });

  const digitalTwinsMutation = trpc.substantiation.runDigitalTwinSimulation.useMutation({
    onSuccess: () => {
      refetch();
      toast.success("Digital Twins Simulation เสร็จสมบูรณ์");
      setRunningStep(null);
    },
    onError: (error: any) => {
      toast.error("เกิดข้อผิดพลาด: " + error.message);
      setRunningStep(null);
    },
  });

  const completeMutation = trpc.substantiation.update.useMutation({
    onSuccess: () => {
      refetch();
      toast.success("Phase 5 เสร็จสมบูรณ์");
      onComplete();
    },
    onError: (error) => {
      toast.error("เกิดข้อผิดพลาด: " + error.message);
    },
  });

  const runLiterature = () => {
    setRunningStep("literature");
    literatureMutation.mutate({
      projectId,
      compounds: screeningData?.selectedCompounds || [],
      healthClaims: [screeningData?.targetCondition || "general health support"],
    });
  };

  const runDigitalTwins = () => {
    setRunningStep("digital_twins");
    digitalTwinsMutation.mutate({
      projectId,
      formula: (screeningData?.selectedCompounds || []).map((c: string) => ({ compound: c, dose: "500mg" })),
      populationProfile: {
        ageRange: "25-65",
        gender: "all",
        healthConditions: [],
      },
    });
  };

  const handleComplete = () => {
    completeMutation.mutate({ projectId, isCompleted: true });
  };

  const isCompleted = data?.isCompleted;
  const hasLiterature = data?.literatureReferences && data.literatureReferences.length > 0;
  const hasDigitalTwins = data?.digitalTwinResults;

  const hasEvidence = hasLiterature || hasDigitalTwins;

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-violet-400/10">
                <FileSearch className="h-5 w-5 text-violet-400" />
              </div>
              <div>
                <CardTitle>Phase 5: Substantiation</CardTitle>
                <CardDescription>
                  รวบรวมหลักฐานทางวิทยาศาสตร์เพื่อยืนยันประสิทธิภาพ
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
          <MethodologyInfo phase={5} />

          {/* Research Tools */}
          <PhaseToolLinks phase={5} />

          {/* Approach Selection */}
          <Tabs value={approach} onValueChange={(v) => setApproach(v as any)}>
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="literature" disabled={isCompleted}>
                <BookOpen className="mr-2 h-4 w-4" />
                Literature-based
              </TabsTrigger>
              <TabsTrigger value="digital_twins" disabled={isCompleted}>
                <Cpu className="mr-2 h-4 w-4" />
                Digital Twins
              </TabsTrigger>
            </TabsList>

            {/* Literature-based */}
            <TabsContent value="literature" className="mt-4">
              <Card className={hasLiterature ? "border-emerald-400/50" : ""}>
                <CardHeader className="pb-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className={`p-2 rounded-lg ${hasLiterature ? "bg-emerald-400/10" : "bg-muted"}`}>
                        <BookOpen className={`h-4 w-4 ${hasLiterature ? "text-emerald-400" : "text-muted-foreground"}`} />
                      </div>
                      <div>
                        <CardTitle className="text-base">Literature Review</CardTitle>
                        <CardDescription className="text-xs">
                          ค้นหาและวิเคราะห์งานวิจัยที่เกี่ยวข้อง
                        </CardDescription>
                      </div>
                    </div>
                    {hasLiterature ? (
                      <CheckCircle2 className="h-5 w-5 text-emerald-400" />
                    ) : (
                      <Button
                        size="sm"
                        onClick={runLiterature}
                        disabled={runningStep !== null || isCompleted}
                      >
                        {runningStep === "literature" ? (
                          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                        ) : (
                          <Play className="mr-2 h-4 w-4" />
                        )}
                        เริ่มค้นหา
                      </Button>
                    )}
                  </div>
                </CardHeader>
                {hasLiterature && (
                  <CardContent className="pt-0">
                    <div className="bg-muted/50 rounded-lg p-4 space-y-4">
                      <h4 className="text-sm font-medium">งานวิจัยที่พบ ({data.literatureReferences?.length || 0} รายการ):</h4>
                      <div className="space-y-3">
                        {data.literatureReferences?.slice(0, 5).map((ref: any, i: number) => (
                          <div key={i} className="p-3 bg-background rounded border">
                            <div className="flex items-start justify-between gap-2">
                              <div>
                                <h5 className="text-sm font-medium line-clamp-2">
                                  {ref.title || ref.name || `Study ${i + 1}`}
                                </h5>
                                {ref.authors && (
                                  <p className="text-xs text-muted-foreground mt-1">
                                    {ref.authors}
                                  </p>
                                )}
                                {ref.journal && (
                                  <p className="text-xs text-muted-foreground">
                                    {ref.journal} {ref.year && `(${ref.year})`}
                                  </p>
                                )}
                              </div>
                              {ref.url && (
                                <a href={ref.url} target="_blank" rel="noopener noreferrer">
                                  <Button variant="ghost" size="icon" className="h-8 w-8">
                                    <ExternalLink className="h-4 w-4" />
                                  </Button>
                                </a>
                              )}
                            </div>
                          </div>
                        ))}
                      </div>
                      {data?.evidenceStrength && (
                        <div className="flex items-center justify-between pt-2 border-t">
                          <span className="text-sm text-muted-foreground">ระดับความน่าเชื่อถือ:</span>
                          <span className="font-medium text-primary">
                            {data.evidenceStrength}
                          </span>
                        </div>
                      )}
                    </div>
                  </CardContent>
                )}
              </Card>
            </TabsContent>

            {/* Digital Twins */}
            <TabsContent value="digital_twins" className="mt-4">
              <Card className={hasDigitalTwins ? "border-emerald-400/50" : ""}>
                <CardHeader className="pb-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className={`p-2 rounded-lg ${hasDigitalTwins ? "bg-emerald-400/10" : "bg-muted"}`}>
                        <Cpu className={`h-4 w-4 ${hasDigitalTwins ? "text-emerald-400" : "text-muted-foreground"}`} />
                      </div>
                      <div>
                        <CardTitle className="text-base">Digital Twins Simulation</CardTitle>
                        <CardDescription className="text-xs">
                          จำลองผลลัพธ์ด้วย Digital Twins
                        </CardDescription>
                      </div>
                    </div>
                    {hasDigitalTwins ? (
                      <CheckCircle2 className="h-5 w-5 text-emerald-400" />
                    ) : (
                      <Button
                        size="sm"
                        onClick={runDigitalTwins}
                        disabled={runningStep !== null || isCompleted}
                      >
                        {runningStep === "digital_twins" ? (
                          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                        ) : (
                          <Play className="mr-2 h-4 w-4" />
                        )}
                        เริ่มจำลอง
                      </Button>
                    )}
                  </div>
                </CardHeader>
                {hasDigitalTwins && (
                  <CardContent className="pt-0">
                    <div className="bg-muted/50 rounded-lg p-4 space-y-4">
                      <h4 className="text-sm font-medium">ผลการจำลอง:</h4>
                      <div className="grid grid-cols-2 gap-4">
                        {data.digitalTwinResults?.predictedEfficacy && (
                          <div className="p-3 bg-background rounded border text-center">
                            <div className="text-xs text-muted-foreground">Predicted Efficacy</div>
                            <div className="text-xl font-bold text-primary">
                              {typeof data.digitalTwinResults.predictedEfficacy === 'number'
                                ? `${(data.digitalTwinResults.predictedEfficacy * 100).toFixed(0)}%`
                                : data.digitalTwinResults.predictedEfficacy}
                            </div>
                          </div>
                        )}
                        {data.digitalTwinResults?.confidenceInterval && (
                          <div className="p-3 bg-background rounded border text-center">
                            <div className="text-xs text-muted-foreground">Confidence Interval</div>
                            <div className="text-xl font-bold text-primary">
                              {data.digitalTwinResults.confidenceInterval}
                            </div>
                          </div>
                        )}
                      </div>
                      {data.digitalTwinResults?.simulationDetails && (
                        <div className="p-3 bg-background rounded border">
                          <h5 className="text-xs text-muted-foreground mb-2">รายละเอียด:</h5>
                          <p className="text-sm">
                            {typeof data.digitalTwinResults.simulationDetails === 'string'
                              ? data.digitalTwinResults.simulationDetails
                              : JSON.stringify(data.digitalTwinResults.simulationDetails)}
                          </p>
                        </div>
                      )}
                    </div>
                  </CardContent>
                )}
              </Card>
            </TabsContent>
          </Tabs>

          {/* FDA Documentation */}
          {data?.fdaDocumentation && (
            <Card className="bg-muted/30">
              <CardContent className="pt-6">
                <h4 className="font-medium mb-2">เอกสารสำหรับยื่น อย.</h4>
                <div className="text-sm text-muted-foreground">
                  {typeof data.fdaDocumentation === 'string'
                    ? data.fdaDocumentation
                    : "เอกสารพร้อมสำหรับการยื่นขออนุญาต"}
                </div>
              </CardContent>
            </Card>
          )}

          {/* Complete Button */}
          {!isCompleted && hasEvidence && (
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
