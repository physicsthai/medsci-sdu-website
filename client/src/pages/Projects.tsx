import DashboardLayout from "@/components/DashboardLayout";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { trpc } from "@/lib/trpc";
import { Link } from "wouter";
import { useState } from "react";
import {
  Plus,
  Search,
  FolderKanban,
  Sparkles,
  Brain,
  Shield,
  FlaskConical,
  FileSearch,
  Scale,
  Rocket,
  MoreVertical,
  Trash2,
  Calendar,
} from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { toast } from "sonner";
import { format } from "date-fns";

const phaseInfo = {
  idea_generation: { label: "Idea Generation", icon: Sparkles, color: "text-purple-400", bg: "bg-purple-400/10" },
  ai_screening: { label: "AI Screening", icon: Brain, color: "text-emerald-400", bg: "bg-emerald-400/10" },
  safety_assessment: { label: "Safety Assessment", icon: Shield, color: "text-amber-400", bg: "bg-amber-400/10" },
  optimization: { label: "Optimization", icon: FlaskConical, color: "text-blue-400", bg: "bg-blue-400/10" },
  substantiation: { label: "Substantiation", icon: FileSearch, color: "text-violet-400", bg: "bg-violet-400/10" },
  regulatory_check: { label: "Regulatory Check", icon: Scale, color: "text-rose-400", bg: "bg-rose-400/10" },
  launch: { label: "Launch", icon: Rocket, color: "text-emerald-400", bg: "bg-emerald-400/10" },
};

const statusInfo = {
  draft: { label: "Draft", color: "text-muted-foreground", bg: "bg-muted" },
  in_progress: { label: "In Progress", color: "text-primary", bg: "bg-primary/10" },
  completed: { label: "Completed", color: "text-emerald-400", bg: "bg-emerald-400/10" },
  on_hold: { label: "On Hold", color: "text-amber-400", bg: "bg-amber-400/10" },
  cancelled: { label: "Cancelled", color: "text-destructive", bg: "bg-destructive/10" },
};

export default function Projects() {
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [phaseFilter, setPhaseFilter] = useState<string>("all");

  const { data: projects, isLoading, refetch } = trpc.project.list.useQuery();
  const deleteMutation = trpc.project.delete.useMutation({
    onSuccess: () => {
      toast.success("ลบโปรเจกต์เรียบร้อยแล้ว");
      refetch();
    },
    onError: (error) => {
      toast.error("เกิดข้อผิดพลาด: " + error.message);
    },
  });

  const filteredProjects = projects?.filter((project) => {
    const matchesSearch = project.name.toLowerCase().includes(search.toLowerCase());
    const matchesStatus = statusFilter === "all" || project.status === statusFilter;
    const matchesPhase = phaseFilter === "all" || project.currentPhase === phaseFilter;
    return matchesSearch && matchesStatus && matchesPhase;
  });

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold">โปรเจกต์ทั้งหมด</h1>
            <p className="text-muted-foreground">
              จัดการโปรเจกต์อาหารเสริมของคุณ
            </p>
          </div>
          <Link href="/projects/new">
            <Button>
              <Plus className="mr-2 h-4 w-4" />
              สร้างโปรเจกต์ใหม่
            </Button>
          </Link>
        </div>

        {/* Filters */}
        <Card>
          <CardContent className="pt-6">
            <div className="flex flex-col sm:flex-row gap-4">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="ค้นหาโปรเจกต์..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="pl-9"
                />
              </div>
              <Select value={statusFilter} onValueChange={setStatusFilter}>
                <SelectTrigger className="w-full sm:w-[180px]">
                  <SelectValue placeholder="สถานะ" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">ทุกสถานะ</SelectItem>
                  <SelectItem value="draft">Draft</SelectItem>
                  <SelectItem value="in_progress">In Progress</SelectItem>
                  <SelectItem value="completed">Completed</SelectItem>
                  <SelectItem value="on_hold">On Hold</SelectItem>
                  <SelectItem value="cancelled">Cancelled</SelectItem>
                </SelectContent>
              </Select>
              <Select value={phaseFilter} onValueChange={setPhaseFilter}>
                <SelectTrigger className="w-full sm:w-[180px]">
                  <SelectValue placeholder="Phase" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">ทุก Phase</SelectItem>
                  {Object.entries(phaseInfo).map(([key, info]) => (
                    <SelectItem key={key} value={key}>
                      {info.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </CardContent>
        </Card>

        {/* Projects Grid */}
        {isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {Array.from({ length: 6 }).map((_, i) => (
              <Skeleton key={i} className="h-48" />
            ))}
          </div>
        ) : filteredProjects?.length === 0 ? (
          <Card>
            <CardContent className="py-12">
              <div className="text-center">
                <FolderKanban className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
                <h3 className="text-lg font-medium mb-2">ไม่พบโปรเจกต์</h3>
                <p className="text-muted-foreground mb-4">
                  {search || statusFilter !== "all" || phaseFilter !== "all"
                    ? "ลองเปลี่ยนตัวกรองหรือคำค้นหา"
                    : "เริ่มต้นสร้างโปรเจกต์แรกของคุณ"}
                </p>
                {!search && statusFilter === "all" && phaseFilter === "all" && (
                  <Link href="/projects/new">
                    <Button>
                      <Plus className="mr-2 h-4 w-4" />
                      สร้างโปรเจกต์ใหม่
                    </Button>
                  </Link>
                )}
              </div>
            </CardContent>
          </Card>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredProjects?.map((project) => {
              const phase = phaseInfo[project.currentPhase as keyof typeof phaseInfo];
              const status = statusInfo[project.status as keyof typeof statusInfo];
              const PhaseIcon = phase?.icon || Sparkles;

              return (
                <Card key={project.id} className="group hover:border-primary/50 transition-colors">
                  <CardHeader className="pb-3">
                    <div className="flex items-start justify-between">
                      <div className={`p-2 rounded-lg ${phase?.bg} ${phase?.color}`}>
                        <PhaseIcon className="h-5 w-5" />
                      </div>
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" size="icon" className="h-8 w-8">
                            <MoreVertical className="h-4 w-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <AlertDialog>
                            <AlertDialogTrigger asChild>
                              <DropdownMenuItem
                                onSelect={(e) => e.preventDefault()}
                                className="text-destructive focus:text-destructive"
                              >
                                <Trash2 className="mr-2 h-4 w-4" />
                                ลบโปรเจกต์
                              </DropdownMenuItem>
                            </AlertDialogTrigger>
                            <AlertDialogContent>
                              <AlertDialogHeader>
                                <AlertDialogTitle>ยืนยันการลบโปรเจกต์</AlertDialogTitle>
                                <AlertDialogDescription>
                                  คุณแน่ใจหรือไม่ว่าต้องการลบโปรเจกต์ "{project.name}"?
                                  การดำเนินการนี้ไม่สามารถย้อนกลับได้
                                </AlertDialogDescription>
                              </AlertDialogHeader>
                              <AlertDialogFooter>
                                <AlertDialogCancel>ยกเลิก</AlertDialogCancel>
                                <AlertDialogAction
                                  onClick={() => deleteMutation.mutate({ id: project.id })}
                                  className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
                                >
                                  ลบโปรเจกต์
                                </AlertDialogAction>
                              </AlertDialogFooter>
                            </AlertDialogContent>
                          </AlertDialog>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </div>
                    <Link href={`/projects/${project.id}`}>
                      <CardTitle className="text-lg hover:text-primary transition-colors cursor-pointer">
                        {project.name}
                      </CardTitle>
                    </Link>
                    <CardDescription className="line-clamp-2">
                      {project.description || "ไม่มีคำอธิบาย"}
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="flex items-center justify-between">
                      <div className={`px-2.5 py-1 rounded-full text-xs font-medium ${status?.bg} ${status?.color}`}>
                        {status?.label}
                      </div>
                      <div className="flex items-center gap-1 text-xs text-muted-foreground">
                        <Calendar className="h-3 w-3" />
                        {format(new Date(project.updatedAt), "dd/MM/yyyy")}
                      </div>
                    </div>
                    <div className="mt-3 pt-3 border-t border-border/50">
                      <div className="text-xs text-muted-foreground mb-1">Current Phase</div>
                      <div className={`text-sm font-medium ${phase?.color}`}>
                        {phase?.label}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        )}
      </div>
    </DashboardLayout>
  );
}
