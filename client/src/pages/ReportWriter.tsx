import DashboardLayout from "@/components/DashboardLayout";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Separator } from "@/components/ui/separator";
import { trpc } from "@/lib/trpc";
import { useState, useMemo } from "react";
import { toast } from "sonner";
import {
  FileText, BookOpen, Loader2, ExternalLink, Download, Trash2,
  CheckCircle2, Clock, AlertCircle, GraduationCap, Globe2, Plus
} from "lucide-react";

export default function ReportWriter() {
  const { data: myProjects } = trpc.project.list.useQuery();
  const { data: myReports, refetch: refetchReports } = trpc.report.getMyReports.useQuery();
  const { data: journals } = trpc.report.getJournals.useQuery();
  const generateFiveChapter = trpc.report.generateFiveChapter.useMutation();
  const generateQ1 = trpc.report.generateQ1Manuscript.useMutation();
  const deleteReport = trpc.report.deleteReport.useMutation();

  // 5-Chapter form
  const [fc_projectId, setFcProjectId] = useState<string>("");
  const [fc_language, setFcLanguage] = useState<string>("th");
  const [fc_authorName, setFcAuthorName] = useState("");
  const [fc_institution, setFcInstitution] = useState("");
  const [fc_coAuthors, setFcCoAuthors] = useState("");
  const [fc_title, setFcTitle] = useState("");

  // Q1 Manuscript form
  const [q1_projectId, setQ1ProjectId] = useState<string>("");
  const [q1_language, setQ1Language] = useState<string>("en");
  const [q1_authorName, setQ1AuthorName] = useState("");
  const [q1_institution, setQ1Institution] = useState("");
  const [q1_coAuthors, setQ1CoAuthors] = useState("");
  const [q1_targetJournal, setQ1TargetJournal] = useState<string>("");
  const [q1_manuscriptType, setQ1ManuscriptType] = useState<string>("original_research");
  const [q1_wordLimit, setQ1WordLimit] = useState<string>("");
  const [q1_title, setQ1Title] = useState("");

  const handleGenerateFiveChapter = async () => {
    if (!fc_projectId || !fc_authorName || !fc_institution) {
      toast.error("กรุณากรอกข้อมูลให้ครบ: โปรเจกต์, ชื่อผู้วิจัย, สถาบัน");
      return;
    }
    try {
      const result = await generateFiveChapter.mutateAsync({
        projectId: parseInt(fc_projectId),
        language: fc_language as "th" | "en",
        authorName: fc_authorName,
        institution: fc_institution,
        coAuthors: fc_coAuthors ? fc_coAuthors.split(",").map(s => s.trim()) : undefined,
        title: fc_title || undefined,
      });
      toast.success("สร้างรายงาน 5 บทสำเร็จ!");
      window.open(result.url, "_blank");
      refetchReports();
    } catch (e: any) {
      toast.error(`เกิดข้อผิดพลาด: ${e.message}`);
    }
  };

  const handleGenerateQ1 = async () => {
    if (!q1_projectId || !q1_authorName || !q1_institution || !q1_targetJournal) {
      toast.error("กรุณากรอกข้อมูลให้ครบ: โปรเจกต์, ชื่อผู้วิจัย, สถาบัน, วารสาร");
      return;
    }
    try {
      const result = await generateQ1.mutateAsync({
        projectId: parseInt(q1_projectId),
        language: q1_language as "th" | "en",
        authorName: q1_authorName,
        institution: q1_institution,
        coAuthors: q1_coAuthors ? q1_coAuthors.split(",").map(s => s.trim()) : undefined,
        targetJournal: q1_targetJournal,
        manuscriptType: q1_manuscriptType as any,
        wordLimit: q1_wordLimit ? parseInt(q1_wordLimit) : undefined,
        title: q1_title || undefined,
      });
      toast.success("สร้าง Q1 Manuscript สำเร็จ!");
      window.open(result.url, "_blank");
      refetchReports();
    } catch (e: any) {
      toast.error(`เกิดข้อผิดพลาด: ${e.message}`);
    }
  };

  const handleDeleteReport = async (id: number) => {
    try {
      await deleteReport.mutateAsync({ id });
      toast.success("ลบรายงานสำเร็จ");
      refetchReports();
    } catch (e: any) {
      toast.error(`เกิดข้อผิดพลาด: ${e.message}`);
    }
  };

  const statusIcon = (status: string) => {
    switch (status) {
      case "completed": return <CheckCircle2 className="h-4 w-4 text-emerald-500" />;
      case "generating": return <Loader2 className="h-4 w-4 text-blue-500 animate-spin" />;
      case "draft": return <Clock className="h-4 w-4 text-gray-400" />;
      default: return <AlertCircle className="h-4 w-4 text-amber-500" />;
    }
  };

  return (
    <DashboardLayout>
      <div className="container max-w-6xl py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground flex items-center gap-3">
            <FileText className="h-8 w-8 text-emerald-600" />
            Research Report Writer
          </h1>
          <p className="text-muted-foreground mt-2">
            สร้างรายงานวิจัย 5 บทฉบับสมบูรณ์ และ Q1 Journal Manuscript อัตโนมัติจากข้อมูลโปรเจกต์
          </p>
        </div>

        <Tabs defaultValue="five_chapter" className="space-y-6">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="five_chapter" className="flex items-center gap-2">
              <GraduationCap className="h-4 w-4" /> รายงาน 5 บท
            </TabsTrigger>
            <TabsTrigger value="q1_manuscript" className="flex items-center gap-2">
              <Globe2 className="h-4 w-4" /> Q1 Manuscript
            </TabsTrigger>
            <TabsTrigger value="history" className="flex items-center gap-2">
              <BookOpen className="h-4 w-4" /> ประวัติรายงาน ({myReports?.length || 0})
            </TabsTrigger>
          </TabsList>

          {/* 5-Chapter Report */}
          <TabsContent value="five_chapter">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <GraduationCap className="h-5 w-5 text-emerald-600" />
                  สร้างรายงานวิจัย 5 บท
                </CardTitle>
                <CardDescription>
                  รายงานวิจัยฉบับสมบูรณ์ตามรูปแบบมาตรฐานบัณฑิตศึกษา: บทนำ, เอกสารที่เกี่ยวข้อง, วิธีดำเนินการวิจัย, ผลการวิจัย, สรุปและอภิปรายผล
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label>โปรเจกต์ *</Label>
                    <Select value={fc_projectId} onValueChange={setFcProjectId}>
                      <SelectTrigger>
                        <SelectValue placeholder="เลือกโปรเจกต์" />
                      </SelectTrigger>
                      <SelectContent>
                        {myProjects?.map(p => (
                          <SelectItem key={p.id} value={p.id.toString()}>
                            {p.name}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label>ภาษา *</Label>
                    <Select value={fc_language} onValueChange={setFcLanguage}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="th">ภาษาไทย</SelectItem>
                        <SelectItem value="en">English</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div>
                  <Label>ชื่อรายงาน (ไม่บังคับ)</Label>
                  <Input
                    value={fc_title}
                    onChange={e => setFcTitle(e.target.value)}
                    placeholder="ระบบจะสร้างชื่ออัตโนมัติหากไม่กรอก"
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label>ชื่อผู้วิจัย *</Label>
                    <Input
                      value={fc_authorName}
                      onChange={e => setFcAuthorName(e.target.value)}
                      placeholder="ผศ.ดร.ยุทธนา พิมพ์ทองงาม"
                    />
                  </div>
                  <div>
                    <Label>สถาบัน *</Label>
                    <Input
                      value={fc_institution}
                      onChange={e => setFcInstitution(e.target.value)}
                      placeholder="มหาวิทยาลัยสวนดุสิต"
                    />
                  </div>
                </div>

                <div>
                  <Label>ผู้วิจัยร่วม (คั่นด้วย comma)</Label>
                  <Input
                    value={fc_coAuthors}
                    onChange={e => setFcCoAuthors(e.target.value)}
                    placeholder="ดร.สมชาย ใจดี, ผศ.สมหญิง รักเรียน"
                  />
                </div>

                <Separator />

                <div className="bg-amber-50 border border-amber-200 rounded-lg p-4">
                  <p className="text-sm text-amber-800">
                    <strong>หมายเหตุ:</strong> ระบบจะใช้ AI สร้างเนื้อหาทั้ง 5 บทจากข้อมูลในโปรเจกต์ 
                    หากเชื่อมต่อ AI Tools ภายนอก (Claude, Perplexity ฯลฯ) ระบบจะใช้เครื่องมือที่เหมาะสมกับแต่ละบท
                    การสร้างรายงานอาจใช้เวลา 2-5 นาที
                  </p>
                </div>

                <Button
                  onClick={handleGenerateFiveChapter}
                  disabled={generateFiveChapter.isPending}
                  className="w-full bg-emerald-600 hover:bg-emerald-700"
                  size="lg"
                >
                  {generateFiveChapter.isPending ? (
                    <>
                      <Loader2 className="h-5 w-5 mr-2 animate-spin" />
                      กำลังสร้างรายงาน 5 บท... (อาจใช้เวลา 2-5 นาที)
                    </>
                  ) : (
                    <>
                      <FileText className="h-5 w-5 mr-2" />
                      สร้างรายงานวิจัย 5 บท
                    </>
                  )}
                </Button>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Q1 Manuscript */}
          <TabsContent value="q1_manuscript">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Globe2 className="h-5 w-5 text-blue-600" />
                  สร้าง Q1 Journal Manuscript
                </CardTitle>
                <CardDescription>
                  Manuscript สำหรับตีพิมพ์ในวารสารระดับนานาชาติ Q1 - รองรับ MDPI, Elsevier, Frontiers formats
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label>โปรเจกต์ *</Label>
                    <Select value={q1_projectId} onValueChange={setQ1ProjectId}>
                      <SelectTrigger>
                        <SelectValue placeholder="เลือกโปรเจกต์" />
                      </SelectTrigger>
                      <SelectContent>
                        {myProjects?.map(p => (
                          <SelectItem key={p.id} value={p.id.toString()}>
                            {p.name}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label>วารสารเป้าหมาย *</Label>
                    <Select value={q1_targetJournal} onValueChange={setQ1TargetJournal}>
                      <SelectTrigger>
                        <SelectValue placeholder="เลือกวารสาร" />
                      </SelectTrigger>
                      <SelectContent>
                        {journals?.map(j => (
                          <SelectItem key={j.key} value={j.key}>
                            {j.name} ({j.format}, {j.wordLimit} words)
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label>ประเภท Manuscript *</Label>
                    <Select value={q1_manuscriptType} onValueChange={setQ1ManuscriptType}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="original_research">Original Research</SelectItem>
                        <SelectItem value="review">Review Article</SelectItem>
                        <SelectItem value="systematic_review">Systematic Review</SelectItem>
                        <SelectItem value="meta_analysis">Meta-Analysis</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label>ภาษา</Label>
                    <Select value={q1_language} onValueChange={setQ1Language}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="en">English (แนะนำสำหรับ Q1)</SelectItem>
                        <SelectItem value="th">ภาษาไทย</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div>
                  <Label>ชื่อ Manuscript (ไม่บังคับ)</Label>
                  <Input
                    value={q1_title}
                    onChange={e => setQ1Title(e.target.value)}
                    placeholder="ระบบจะสร้างชื่ออัตโนมัติหากไม่กรอก"
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label>ชื่อผู้วิจัย (Corresponding Author) *</Label>
                    <Input
                      value={q1_authorName}
                      onChange={e => setQ1AuthorName(e.target.value)}
                      placeholder="Yutthana Pimthongngam"
                    />
                  </div>
                  <div>
                    <Label>สถาบัน *</Label>
                    <Input
                      value={q1_institution}
                      onChange={e => setQ1Institution(e.target.value)}
                      placeholder="Suan Dusit University, Bangkok, Thailand"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label>ผู้วิจัยร่วม (Co-Authors, คั่นด้วย comma)</Label>
                    <Input
                      value={q1_coAuthors}
                      onChange={e => setQ1CoAuthors(e.target.value)}
                      placeholder="Author Two, Author Three"
                    />
                  </div>
                  <div>
                    <Label>Word Limit (ไม่บังคับ)</Label>
                    <Input
                      type="number"
                      value={q1_wordLimit}
                      onChange={e => setQ1WordLimit(e.target.value)}
                      placeholder="ใช้ค่าเริ่มต้นของวารสาร"
                    />
                  </div>
                </div>

                <Separator />

                <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                  <p className="text-sm text-blue-800">
                    <strong>Q1 Journal Guidelines:</strong> Manuscript จะถูกสร้างตามรูปแบบของวารสารที่เลือก 
                    รวมถึง Structured Abstract, Keywords, Highlights, และ References ในรูปแบบที่ถูกต้อง
                    แนะนำให้ใช้ Paperpal (Simulation Mode) ตรวจสอบคุณภาพก่อนส่งตีพิมพ์
                  </p>
                </div>

                <Button
                  onClick={handleGenerateQ1}
                  disabled={generateQ1.isPending}
                  className="w-full bg-blue-600 hover:bg-blue-700"
                  size="lg"
                >
                  {generateQ1.isPending ? (
                    <>
                      <Loader2 className="h-5 w-5 mr-2 animate-spin" />
                      กำลังสร้าง Q1 Manuscript... (อาจใช้เวลา 2-5 นาที)
                    </>
                  ) : (
                    <>
                      <Globe2 className="h-5 w-5 mr-2" />
                      สร้าง Q1 Journal Manuscript
                    </>
                  )}
                </Button>
              </CardContent>
            </Card>
          </TabsContent>

          {/* History */}
          <TabsContent value="history">
            <Card>
              <CardHeader>
                <CardTitle>ประวัติรายงานที่สร้าง</CardTitle>
                <CardDescription>รายงานและ manuscripts ทั้งหมดที่เคยสร้าง</CardDescription>
              </CardHeader>
              <CardContent>
                {!myReports?.length ? (
                  <div className="text-center py-12 text-muted-foreground">
                    <FileText className="h-12 w-12 mx-auto mb-4 opacity-30" />
                    <p>ยังไม่มีรายงาน - เริ่มสร้างรายงานแรกของคุณ</p>
                  </div>
                ) : (
                  <div className="space-y-3">
                    {myReports.map(report => (
                      <div key={report.id} className="flex items-center justify-between p-4 border rounded-lg hover:bg-muted/50 transition-colors">
                        <div className="flex items-center gap-3">
                          {statusIcon(report.status)}
                          <div>
                            <p className="font-medium text-sm">{report.title}</p>
                            <div className="flex items-center gap-2 mt-1">
                              <Badge variant="outline" className="text-xs">
                                {report.reportType === "five_chapter" ? "รายงาน 5 บท" : report.reportType === "q1_manuscript" ? "Q1 Manuscript" : "IMRAD"}
                              </Badge>
                              <Badge variant="secondary" className="text-xs">
                                {report.language === "th" ? "ไทย" : "EN"}
                              </Badge>
                              {report.targetJournal && (
                                <Badge variant="secondary" className="text-xs">{report.targetJournal}</Badge>
                              )}
                              <span className="text-xs text-muted-foreground">
                                {new Date(report.createdAt).toLocaleDateString("th-TH")}
                              </span>
                            </div>
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          {report.exportUrl && (
                            <Button size="sm" variant="outline" asChild>
                              <a href={report.exportUrl} target="_blank" rel="noopener noreferrer">
                                <ExternalLink className="h-3 w-3 mr-1" /> เปิด
                              </a>
                            </Button>
                          )}
                          <Button
                            size="sm"
                            variant="ghost"
                            className="text-red-500 hover:text-red-700"
                            onClick={() => handleDeleteReport(report.id)}
                          >
                            <Trash2 className="h-3 w-3" />
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </DashboardLayout>
  );
}
