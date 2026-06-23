import { useAuth } from "@/_core/hooks/useAuth";
import DashboardLayout from "@/components/DashboardLayout";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { trpc } from "@/lib/trpc";
import { Link } from "wouter";
import {
  Plus,
  FolderKanban,
  Clock,
  CheckCircle2,
  PauseCircle,
  FileText,
  TrendingUp,
  Sparkles,
  Brain,
  Shield,
  FlaskConical,
  FileSearch,
  Scale,
  Rocket,
  ArrowRight,
} from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";

const phaseInfo = {
  idea_generation: { label: "Idea Generation", icon: Sparkles, color: "text-purple-400" },
  ai_screening: { label: "AI Screening", icon: Brain, color: "text-emerald-400" },
  safety_assessment: { label: "Safety Assessment", icon: Shield, color: "text-amber-400" },
  optimization: { label: "Optimization", icon: FlaskConical, color: "text-blue-400" },
  substantiation: { label: "Substantiation", icon: FileSearch, color: "text-violet-400" },
  regulatory_check: { label: "Regulatory Check", icon: Scale, color: "text-rose-400" },
  launch: { label: "Launch", icon: Rocket, color: "text-emerald-400" },
};

const statusInfo = {
  draft: { label: "Draft", color: "text-muted-foreground", bg: "bg-muted" },
  in_progress: { label: "In Progress", color: "text-primary", bg: "bg-primary/10" },
  completed: { label: "Completed", color: "text-emerald-400", bg: "bg-emerald-400/10" },
  on_hold: { label: "On Hold", color: "text-amber-400", bg: "bg-amber-400/10" },
  cancelled: { label: "Cancelled", color: "text-destructive", bg: "bg-destructive/10" },
};

export default function Dashboard() {
  const { user } = useAuth();
  const { data: stats, isLoading: statsLoading } = trpc.project.stats.useQuery();
  const { data: projects, isLoading: projectsLoading } = trpc.project.list.useQuery();

  const recentProjects = projects?.slice(0, 5) || [];

  return (
    <DashboardLayout>
      <div className="space-y-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold">Dashboard</h1>
            <p className="text-muted-foreground">
              ยินดีต้อนรับ, {user?.name || "User"}
            </p>
          </div>
          <Link href="/projects/new">
            <Button>
              <Plus className="mr-2 h-4 w-4" />
              สร้างโปรเจกต์ใหม่
            </Button>
          </Link>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                โปรเจกต์ทั้งหมด
              </CardTitle>
              <FolderKanban className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              {statsLoading ? (
                <Skeleton className="h-8 w-16" />
              ) : (
                <div className="text-2xl font-bold">{stats?.total || 0}</div>
              )}
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                กำลังดำเนินการ
              </CardTitle>
              <Clock className="h-4 w-4 text-primary" />
            </CardHeader>
            <CardContent>
              {statsLoading ? (
                <Skeleton className="h-8 w-16" />
              ) : (
                <div className="text-2xl font-bold text-primary">
                  {stats?.inProgress || 0}
                </div>
              )}
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                เสร็จสมบูรณ์
              </CardTitle>
              <CheckCircle2 className="h-4 w-4 text-emerald-400" />
            </CardHeader>
            <CardContent>
              {statsLoading ? (
                <Skeleton className="h-8 w-16" />
              ) : (
                <div className="text-2xl font-bold text-emerald-400">
                  {stats?.completed || 0}
                </div>
              )}
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                พักไว้ชั่วคราว
              </CardTitle>
              <PauseCircle className="h-4 w-4 text-amber-400" />
            </CardHeader>
            <CardContent>
              {statsLoading ? (
                <Skeleton className="h-8 w-16" />
              ) : (
                <div className="text-2xl font-bold text-amber-400">
                  {stats?.onHold || 0}
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Phase Distribution */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <TrendingUp className="h-5 w-5" />
              การกระจายตาม Phase
            </CardTitle>
            <CardDescription>
              จำนวนโปรเจกต์ในแต่ละขั้นตอน
            </CardDescription>
          </CardHeader>
          <CardContent>
            {statsLoading ? (
              <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-4">
                {Array.from({ length: 7 }).map((_, i) => (
                  <Skeleton key={i} className="h-24" />
                ))}
              </div>
            ) : (
              <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-4">
                {Object.entries(phaseInfo).map(([key, info]) => {
                  const count = stats?.byPhase?.[key as keyof typeof stats.byPhase] || 0;
                  return (
                    <div
                      key={key}
                      className="p-4 rounded-lg bg-muted/50 text-center"
                    >
                      <info.icon className={`h-6 w-6 mx-auto mb-2 ${info.color}`} />
                      <div className="text-2xl font-bold">{count}</div>
                      <div className="text-xs text-muted-foreground truncate">
                        {info.label}
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </CardContent>
        </Card>

        {/* Recent Projects */}
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <div>
              <CardTitle className="flex items-center gap-2">
                <FileText className="h-5 w-5" />
                โปรเจกต์ล่าสุด
              </CardTitle>
              <CardDescription>
                โปรเจกต์ที่อัปเดตล่าสุด
              </CardDescription>
            </div>
            <Link href="/projects">
              <Button variant="ghost" size="sm">
                ดูทั้งหมด
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
          </CardHeader>
          <CardContent>
            {projectsLoading ? (
              <div className="space-y-4">
                {Array.from({ length: 3 }).map((_, i) => (
                  <Skeleton key={i} className="h-16" />
                ))}
              </div>
            ) : recentProjects.length === 0 ? (
              <div className="text-center py-8">
                <FolderKanban className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
                <p className="text-muted-foreground mb-4">
                  ยังไม่มีโปรเจกต์
                </p>
                <Link href="/projects/new">
                  <Button>
                    <Plus className="mr-2 h-4 w-4" />
                    สร้างโปรเจกต์แรก
                  </Button>
                </Link>
              </div>
            ) : (
              <div className="space-y-4">
                {recentProjects.map((project) => {
                  const phase = phaseInfo[project.currentPhase as keyof typeof phaseInfo];
                  const status = statusInfo[project.status as keyof typeof statusInfo];
                  return (
                    <Link key={project.id} href={`/projects/${project.id}`}>
                      <div className="flex items-center justify-between p-4 rounded-lg bg-muted/30 hover:bg-muted/50 transition-colors cursor-pointer">
                        <div className="flex items-center gap-4">
                          <div className={`p-2 rounded-lg bg-muted ${phase?.color}`}>
                            {phase && <phase.icon className="h-5 w-5" />}
                          </div>
                          <div>
                            <h3 className="font-medium">{project.name}</h3>
                            <p className="text-sm text-muted-foreground">
                              {phase?.label}
                            </p>
                          </div>
                        </div>
                        <div className={`px-2.5 py-1 rounded-full text-xs font-medium ${status?.bg} ${status?.color}`}>
                          {status?.label}
                        </div>
                      </div>
                    </Link>
                  );
                })}
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
}
