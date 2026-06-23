import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { trpc } from "@/lib/trpc";
import { useState } from "react";
import {
  Upload,
  FileText,
  Folder,
  Download,
  Trash2,
  Search,
  Plus,
  Loader2,
  File,
  FileImage,
  FileSpreadsheet,
} from "lucide-react";
import { toast } from "sonner";
import { format } from "date-fns";

const categories = [
  { value: "research_paper", label: "งานวิจัย" },
  { value: "test_report", label: "รายงานผลทดสอบ" },
  { value: "certificate", label: "ใบรับรอง" },
  { value: "regulatory_doc", label: "เอกสาร อย." },
  { value: "formula_doc", label: "เอกสารสูตร" },
  { value: "marketing_doc", label: "เอกสารการตลาด" },
  { value: "other", label: "อื่นๆ" },
] as const;

type CategoryValue = typeof categories[number]["value"];

const phases = [
  { value: "idea_generation", label: "Phase 1: Idea Generation" },
  { value: "ai_screening", label: "Phase 2: AI Screening" },
  { value: "safety_assessment", label: "Phase 3: Safety Assessment" },
  { value: "optimization", label: "Phase 4: Optimization" },
  { value: "substantiation", label: "Phase 5: Substantiation" },
  { value: "regulatory_check", label: "Phase 6: Regulatory Check" },
  { value: "launch", label: "Phase 7: Launch" },
] as const;

type PhaseValue = typeof phases[number]["value"];

const getFileIcon = (fileType: string) => {
  if (fileType?.includes("image")) return FileImage;
  if (fileType?.includes("spreadsheet") || fileType?.includes("excel")) return FileSpreadsheet;
  return File;
};

interface Props {
  projectId: number;
  currentPhase?: PhaseValue;
}

export default function ProjectDocuments({ projectId, currentPhase }: Props) {
  const [search, setSearch] = useState("");
  const [categoryFilter, setCategoryFilter] = useState<string>("all");
  const [uploadDialogOpen, setUploadDialogOpen] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [newDoc, setNewDoc] = useState({
    name: "",
    category: "other" as CategoryValue,
    phase: (currentPhase || "idea_generation") as PhaseValue,
    description: "",
    file: null as File | null,
  });

  const { data: documents, isLoading, refetch } = trpc.document.list.useQuery({ projectId });

  const uploadMutation = trpc.document.upload.useMutation({
    onSuccess: () => {
      refetch();
      toast.success("อัปโหลดเอกสารเรียบร้อยแล้ว");
      setUploadDialogOpen(false);
      setNewDoc({ 
        name: "", 
        category: "other", 
        phase: currentPhase || "idea_generation",
        description: "",
        file: null 
      });
    },
    onError: (error: any) => {
      toast.error("เกิดข้อผิดพลาด: " + error.message);
    },
  });

  const deleteMutation = trpc.document.delete.useMutation({
    onSuccess: () => {
      refetch();
      toast.success("ลบเอกสารเรียบร้อยแล้ว");
    },
    onError: (error: any) => {
      toast.error("เกิดข้อผิดพลาด: " + error.message);
    },
  });

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setNewDoc({
        ...newDoc,
        file,
        name: newDoc.name || file.name,
      });
    }
  };

  const handleUpload = async () => {
    if (!newDoc.file || !newDoc.name) {
      toast.error("กรุณากรอกข้อมูลให้ครบถ้วน");
      return;
    }

    setUploading(true);
    try {
      // Convert file to base64
      const reader = new FileReader();
      reader.onload = async () => {
        const base64 = (reader.result as string).split(",")[1];
        uploadMutation.mutate({
          projectId,
          name: newDoc.name,
          category: newDoc.category,
          phase: newDoc.phase,
          description: newDoc.description || undefined,
          fileData: base64,
          fileType: newDoc.file!.type,
          fileSize: newDoc.file!.size,
        });
        setUploading(false);
      };
      reader.readAsDataURL(newDoc.file);
    } catch (error) {
      toast.error("เกิดข้อผิดพลาดในการอัปโหลด");
      setUploading(false);
    }
  };

  const filteredDocuments = documents?.filter((doc) => {
    const matchesSearch = doc.name.toLowerCase().includes(search.toLowerCase());
    const matchesCategory = categoryFilter === "all" || doc.category === categoryFilter;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-primary/10">
                <Folder className="h-5 w-5 text-primary" />
              </div>
              <div>
                <CardTitle>เอกสารโปรเจกต์</CardTitle>
                <CardDescription>
                  จัดเก็บและจัดการเอกสารที่เกี่ยวข้อง
                </CardDescription>
              </div>
            </div>
            <Dialog open={uploadDialogOpen} onOpenChange={setUploadDialogOpen}>
              <DialogTrigger asChild>
                <Button>
                  <Plus className="mr-2 h-4 w-4" />
                  อัปโหลดเอกสาร
                </Button>
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>อัปโหลดเอกสารใหม่</DialogTitle>
                  <DialogDescription>
                    เลือกไฟล์และกรอกข้อมูลเอกสาร
                  </DialogDescription>
                </DialogHeader>
                <div className="space-y-4 py-4">
                  <div className="space-y-2">
                    <Label>ไฟล์เอกสาร *</Label>
                    <Input
                      type="file"
                      onChange={handleFileChange}
                      accept=".pdf,.doc,.docx,.xls,.xlsx,.jpg,.jpeg,.png"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label>ชื่อเอกสาร *</Label>
                    <Input
                      placeholder="ชื่อเอกสาร"
                      value={newDoc.name}
                      onChange={(e) => setNewDoc({ ...newDoc, name: e.target.value })}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label>คำอธิบาย</Label>
                    <Input
                      placeholder="คำอธิบายเอกสาร (ไม่บังคับ)"
                      value={newDoc.description}
                      onChange={(e) => setNewDoc({ ...newDoc, description: e.target.value })}
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label>Phase</Label>
                      <Select
                        value={newDoc.phase}
                        onValueChange={(value) => setNewDoc({ ...newDoc, phase: value as PhaseValue })}
                      >
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          {phases.map((phase) => (
                            <SelectItem key={phase.value} value={phase.value}>
                              {phase.label}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <Label>หมวดหมู่</Label>
                      <Select
                        value={newDoc.category}
                        onValueChange={(value) => setNewDoc({ ...newDoc, category: value as CategoryValue })}
                      >
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          {categories.map((cat) => (
                            <SelectItem key={cat.value} value={cat.value}>
                              {cat.label}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                </div>
                <DialogFooter>
                  <Button variant="outline" onClick={() => setUploadDialogOpen(false)}>
                    ยกเลิก
                  </Button>
                  <Button onClick={handleUpload} disabled={uploading || !newDoc.file}>
                    {uploading ? (
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    ) : (
                      <Upload className="mr-2 h-4 w-4" />
                    )}
                    อัปโหลด
                  </Button>
                </DialogFooter>
              </DialogContent>
            </Dialog>
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          {/* Filters */}
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="ค้นหาเอกสาร..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="pl-9"
              />
            </div>
            <Select value={categoryFilter} onValueChange={setCategoryFilter}>
              <SelectTrigger className="w-full sm:w-[180px]">
                <SelectValue placeholder="หมวดหมู่" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">ทุกหมวดหมู่</SelectItem>
                {categories.map((cat) => (
                  <SelectItem key={cat.value} value={cat.value}>
                    {cat.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Documents List */}
          {isLoading ? (
            <div className="text-center py-8">
              <Loader2 className="h-8 w-8 animate-spin mx-auto text-muted-foreground" />
            </div>
          ) : filteredDocuments?.length === 0 ? (
            <div className="text-center py-12">
              <FileText className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
              <h3 className="font-medium mb-2">ไม่พบเอกสาร</h3>
              <p className="text-sm text-muted-foreground">
                {search || categoryFilter !== "all"
                  ? "ลองเปลี่ยนตัวกรองหรือคำค้นหา"
                  : "เริ่มต้นอัปโหลดเอกสารแรก"}
              </p>
            </div>
          ) : (
            <div className="space-y-2">
              {filteredDocuments?.map((doc) => {
                const FileIcon = getFileIcon(doc.fileType || "");
                const category = categories.find((c) => c.value === doc.category);
                const phase = phases.find((p) => p.value === doc.phase);
                return (
                  <div
                    key={doc.id}
                    className="flex items-center justify-between p-4 rounded-lg bg-muted/30 hover:bg-muted/50 transition-colors"
                  >
                    <div className="flex items-center gap-4">
                      <div className="p-2 rounded-lg bg-muted">
                        <FileIcon className="h-5 w-5 text-muted-foreground" />
                      </div>
                      <div>
                        <h4 className="font-medium">{doc.name}</h4>
                        <div className="flex items-center gap-2 text-xs text-muted-foreground">
                          <span className="px-2 py-0.5 rounded bg-muted">
                            {category?.label || doc.category}
                          </span>
                          <span>•</span>
                          <span>{phase?.label || doc.phase}</span>
                          <span>•</span>
                          <span>{format(new Date(doc.createdAt), "dd/MM/yyyy")}</span>
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      {doc.fileUrl && (
                        <a href={doc.fileUrl} target="_blank" rel="noopener noreferrer">
                          <Button variant="ghost" size="icon">
                            <Download className="h-4 w-4" />
                          </Button>
                        </a>
                      )}
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => deleteMutation.mutate({ id: doc.id })}
                        className="text-destructive hover:text-destructive"
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
