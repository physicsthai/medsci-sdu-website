import DashboardLayout from "@/components/DashboardLayout";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { trpc } from "@/lib/trpc";
import { useLocation } from "wouter";
import { useState } from "react";
import { ArrowLeft, Loader2, Sparkles } from "lucide-react";
import { toast } from "sonner";
import { Link } from "wouter";

export default function NewProject() {
  const [, navigate] = useLocation();
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");

  const createMutation = trpc.project.create.useMutation({
    onSuccess: (data) => {
      toast.success("สร้างโปรเจกต์เรียบร้อยแล้ว");
      navigate(`/projects/${data.id}`);
    },
    onError: (error) => {
      toast.error("เกิดข้อผิดพลาด: " + error.message);
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      toast.error("กรุณากรอกชื่อโปรเจกต์");
      return;
    }
    createMutation.mutate({
      name: name.trim(),
      description: description.trim() || undefined,
    });
  };

  return (
    <DashboardLayout>
      <div className="max-w-2xl mx-auto space-y-6">
        {/* Header */}
        <div className="flex items-center gap-4">
          <Link href="/projects">
            <Button variant="ghost" size="icon">
              <ArrowLeft className="h-5 w-5" />
            </Button>
          </Link>
          <div>
            <h1 className="text-2xl font-bold">สร้างโปรเจกต์ใหม่</h1>
            <p className="text-muted-foreground">
              เริ่มต้นพัฒนาอาหารเสริมของคุณ
            </p>
          </div>
        </div>

        {/* Form */}
        <Card>
          <CardHeader>
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-primary/10">
                <Sparkles className="h-5 w-5 text-primary" />
              </div>
              <div>
                <CardTitle>ข้อมูลโปรเจกต์</CardTitle>
                <CardDescription>
                  กรอกข้อมูลเบื้องต้นของโปรเจกต์
                </CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="name">ชื่อโปรเจกต์ *</Label>
                <Input
                  id="name"
                  placeholder="เช่น Sleep Support Formula"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  disabled={createMutation.isPending}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="description">คำอธิบาย</Label>
                <Textarea
                  id="description"
                  placeholder="อธิบายเกี่ยวกับโปรเจกต์ของคุณ..."
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  rows={4}
                  disabled={createMutation.isPending}
                />
              </div>

              <div className="flex gap-4 pt-4">
                <Link href="/projects" className="flex-1">
                  <Button
                    type="button"
                    variant="outline"
                    className="w-full"
                    disabled={createMutation.isPending}
                  >
                    ยกเลิก
                  </Button>
                </Link>
                <Button
                  type="submit"
                  className="flex-1"
                  disabled={createMutation.isPending || !name.trim()}
                >
                  {createMutation.isPending ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      กำลังสร้าง...
                    </>
                  ) : (
                    "สร้างโปรเจกต์"
                  )}
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>

        {/* Info */}
        <Card className="bg-muted/30">
          <CardContent className="pt-6">
            <h3 className="font-medium mb-2">ขั้นตอนถัดไป</h3>
            <p className="text-sm text-muted-foreground">
              หลังจากสร้างโปรเจกต์แล้ว คุณจะเริ่มต้นที่ Phase 1: Idea Generation
              เพื่อกำหนดเป้าหมายและรายละเอียดของผลิตภัณฑ์
            </p>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
}
