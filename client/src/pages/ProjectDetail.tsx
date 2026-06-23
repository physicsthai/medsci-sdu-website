import DashboardLayout from "@/components/DashboardLayout";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { trpc } from "@/lib/trpc";
import { useParams, useLocation, Link } from "wouter";
import { useState, useEffect } from "react";
import {
  ArrowLeft,
  Sparkles,
  Brain,
  Shield,
  FlaskConical,
  FileSearch,
  Scale,
  Rocket,
  CheckCircle2,
  Circle,
  Loader2,
  FileText,
  Settings,
  BarChart3,
} from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";
import { toast } from "sonner";

// Phase components
import IdeaGenerationPhase from "@/components/phases/IdeaGenerationPhase";
import AIScreeningPhase from "@/components/phases/AIScreeningPhase";
import SafetyAssessmentPhase from "@/components/phases/SafetyAssessmentPhase";
import OptimizationPhase from "@/components/phases/OptimizationPhase";
import SubstantiationPhase from "@/components/phases/SubstantiationPhase";
import RegulatoryCheckPhase from "@/components/phases/RegulatoryCheckPhase";
import LaunchPhase from "@/components/phases/LaunchPhase";
import ProjectDocuments from "@/components/ProjectDocuments";
import ProjectSettings from "@/components/ProjectSettings";
import EvidenceLevelTracker from "@/components/EvidenceLevelTracker";
import ExportReportDialog from "@/components/ExportReportDialog";

const phases = [
  { key: "idea_generation", label: "Idea", fullLabel: "Idea Generation", icon: Sparkles, color: "text-purple-400" },
  { key: "ai_screening", label: "Screening", fullLabel: "AI Screening", icon: Brain, color: "text-emerald-400" },
  { key: "safety_assessment", label: "Safety", fullLabel: "Safety Assessment", icon: Shield, color: "text-amber-400" },
  { key: "optimization", label: "Optimize", fullLabel: "Optimization", icon: FlaskConical, color: "text-blue-400" },
  { key: "substantiation", label: "Evidence", fullLabel: "Substantiation", icon: FileSearch, color: "text-violet-400" },
  { key: "regulatory_check", label: "Regulatory", fullLabel: "Regulatory Check", icon: Scale, color: "text-rose-400" },
  { key: "launch", label: "Launch", fullLabel: "Launch", icon: Rocket, color: "text-emerald-400" },
];

const phaseOrder = phases.map(p => p.key);

export default function ProjectDetail() {
  const params = useParams();
  const [, navigate] = useLocation();
  const projectId = parseInt(params.id || "0");
  const initialPhase = params.phase || "idea_generation";
  
  const [activeTab, setActiveTab] = useState(initialPhase);

  const { data, isLoading, error, refetch } = trpc.project.get.useQuery(
    { id: projectId },
    { enabled: projectId > 0 }
  );

  const updateProjectMutation = trpc.project.update.useMutation({
    onSuccess: () => {
      refetch();
      toast.success("อัปเดตโปรเจกต์เรียบร้อยแล้ว");
    },
    onError: (error) => {
      toast.error("เกิดข้อผิดพลาด: " + error.message);
    },
  });

  useEffect(() => {
    if (params.phase && params.phase !== activeTab) {
      setActiveTab(params.phase);
    }
  }, [params.phase]);

  const handleTabChange = (value: string) => {
    setActiveTab(value);
    navigate(`/projects/${projectId}/${value}`, { replace: true });
  };

  const getPhaseStatus = (phaseKey: string) => {
    if (!data?.phases) return "pending";
    
    const phaseData = {
      idea_generation: data.phases.ideaGeneration,
      ai_screening: data.phases.aiScreening,
      safety_assessment: data.phases.safetyAssessment,
      optimization: data.phases.optimization,
      substantiation: data.phases.substantiation,
      regulatory_check: data.phases.regulatoryCheck,
      launch: data.phases.launch,
    }[phaseKey];

    if (phaseData?.isCompleted) return "completed";
    if (data.project.currentPhase === phaseKey) return "current";
    
    const currentIndex = phaseOrder.indexOf(data.project.currentPhase);
    const phaseIndex = phaseOrder.indexOf(phaseKey);
    
    if (phaseIndex < currentIndex) return "completed";
    return "pending";
  };

  const advanceToNextPhase = () => {
    if (!data?.project) return;
    
    const currentIndex = phaseOrder.indexOf(data.project.currentPhase);
    if (currentIndex < phaseOrder.length - 1) {
      const nextPhase = phaseOrder[currentIndex + 1];
      updateProjectMutation.mutate({
        id: projectId,
        currentPhase: nextPhase as any,
        status: "in_progress",
      });
      setActiveTab(nextPhase);
      navigate(`/projects/${projectId}/${nextPhase}`, { replace: true });
    }
  };

  if (isLoading) {
    return (
      <DashboardLayout>
        <div className="space-y-6">
          <Skeleton className="h-12 w-64" />
          <Skeleton className="h-96" />
        </div>
      </DashboardLayout>
    );
  }

  if (error || !data) {
    return (
      <DashboardLayout>
        <div className="text-center py-12">
          <p className="text-muted-foreground mb-4">ไม่พบโปรเจกต์</p>
          <Link href="/projects">
            <Button>กลับไปหน้าโปรเจกต์</Button>
          </Link>
        </div>
      </DashboardLayout>
    );
  }

  const { project, phases: phaseData } = data;

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
          <div className="flex items-start justify-between gap-4">
          <div className="flex items-center gap-4">
            <Link href="/projects">
              <Button variant="ghost" size="icon">
                <ArrowLeft className="h-5 w-5" />
              </Button>
            </Link>
            <div>
              <h1 className="text-2xl font-bold">{project.name}</h1>
              <p className="text-muted-foreground">
                {project.description || "ไม่มีคำอธิบาย"}
              </p>
            </div>
          </div>
          <ExportReportDialog projectId={projectId} projectName={project.name} />
        </div>

        {/* Phase Progress */}
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between overflow-x-auto pb-2">
              {phases.map((phase, index) => {
                const status = getPhaseStatus(phase.key);
                const PhaseIcon = phase.icon;
                const isActive = activeTab === phase.key;
                
                return (
                  <div key={phase.key} className="flex items-center">
                    <button
                      onClick={() => handleTabChange(phase.key)}
                      className={`flex flex-col items-center gap-2 px-3 py-2 rounded-lg transition-all min-w-[80px] ${
                        isActive ? "bg-primary/10" : "hover:bg-muted"
                      }`}
                    >
                      <div className={`relative p-2 rounded-full ${
                        status === "completed" ? "bg-emerald-400/20" :
                        status === "current" ? "bg-primary/20" :
                        "bg-muted"
                      }`}>
                        {status === "completed" ? (
                          <CheckCircle2 className="h-5 w-5 text-emerald-400" />
                        ) : (
                          <PhaseIcon className={`h-5 w-5 ${
                            status === "current" ? phase.color : "text-muted-foreground"
                          }`} />
                        )}
                      </div>
                      <span className={`text-xs font-medium ${
                        isActive ? "text-primary" :
                        status === "completed" ? "text-emerald-400" :
                        status === "current" ? phase.color :
                        "text-muted-foreground"
                      }`}>
                        {phase.label}
                      </span>
                    </button>
                    {index < phases.length - 1 && (
                      <div className={`w-8 h-0.5 ${
                        getPhaseStatus(phases[index + 1].key) !== "pending" 
                          ? "bg-emerald-400" 
                          : "bg-border"
                      }`} />
                    )}
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>

        {/* Phase Content */}
        <Tabs value={activeTab} onValueChange={handleTabChange}>
          <TabsList className="grid grid-cols-10 w-full">
            {phases.map((phase) => (
              <TabsTrigger key={phase.key} value={phase.key} className="text-xs">
                <phase.icon className="h-4 w-4 mr-1" />
                <span className="hidden sm:inline">{phase.label}</span>
              </TabsTrigger>
            ))}
            <TabsTrigger value="documents" className="text-xs">
              <FileText className="h-4 w-4 mr-1" />
              <span className="hidden sm:inline">Docs</span>
            </TabsTrigger>
            <TabsTrigger value="evidence" className="text-xs">
              <BarChart3 className="h-4 w-4 mr-1" />
              <span className="hidden sm:inline">Evidence</span>
            </TabsTrigger>
            <TabsTrigger value="settings" className="text-xs">
              <Settings className="h-4 w-4 mr-1" />
              <span className="hidden sm:inline">Settings</span>
            </TabsTrigger>
          </TabsList>

          <TabsContent value="idea_generation" className="mt-6">
            <IdeaGenerationPhase
              projectId={projectId}
              data={phaseData.ideaGeneration}
              onComplete={advanceToNextPhase}
              refetch={refetch}
            />
          </TabsContent>

          <TabsContent value="ai_screening" className="mt-6">
            <AIScreeningPhase
              projectId={projectId}
              data={phaseData.aiScreening}
              ideaData={phaseData.ideaGeneration}
              onComplete={advanceToNextPhase}
              refetch={refetch}
            />
          </TabsContent>

          <TabsContent value="safety_assessment" className="mt-6">
            <SafetyAssessmentPhase
              projectId={projectId}
              data={phaseData.safetyAssessment}
              screeningData={phaseData.aiScreening}
              onComplete={advanceToNextPhase}
              refetch={refetch}
            />
          </TabsContent>

          <TabsContent value="optimization" className="mt-6">
            <OptimizationPhase
              projectId={projectId}
              data={phaseData.optimization}
              screeningData={phaseData.aiScreening}
              onComplete={advanceToNextPhase}
              refetch={refetch}
            />
          </TabsContent>

          <TabsContent value="substantiation" className="mt-6">
            <SubstantiationPhase
              projectId={projectId}
              data={phaseData.substantiation}
              screeningData={phaseData.aiScreening}
              onComplete={advanceToNextPhase}
              refetch={refetch}
            />
          </TabsContent>

          <TabsContent value="regulatory_check" className="mt-6">
            <RegulatoryCheckPhase
              projectId={projectId}
              data={phaseData.regulatoryCheck}
              screeningData={phaseData.aiScreening}
              onComplete={advanceToNextPhase}
              refetch={refetch}
            />
          </TabsContent>

          <TabsContent value="launch" className="mt-6">
            <LaunchPhase
              projectId={projectId}
              data={phaseData.launch}
              project={project}
              onComplete={() => {
                updateProjectMutation.mutate({
                  id: projectId,
                  status: "completed",
                });
              }}
              refetch={refetch}
            />
          </TabsContent>

          <TabsContent value="documents" className="mt-6">
            <ProjectDocuments projectId={projectId} />
          </TabsContent>

          <TabsContent value="evidence" className="mt-6">
            <EvidenceLevelTracker phaseData={phaseData} />
          </TabsContent>

          <TabsContent value="settings" className="mt-6">
            <ProjectSettings project={project} refetch={refetch} />
          </TabsContent>
        </Tabs>
      </div>
    </DashboardLayout>
  );
}
