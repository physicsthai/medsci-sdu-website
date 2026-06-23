import DashboardLayout from "@/components/DashboardLayout";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { trpc } from "@/lib/trpc";
import { useState, useMemo } from "react";
import { toast } from "sonner";
import {
  Plug, CheckCircle2, XCircle, Loader2, ExternalLink, Key, Zap,
  Brain, Search, BookOpen, FileText, FlaskConical, Sparkles, Globe, Network, Microscope
} from "lucide-react";

const TOOL_ICONS: Record<string, any> = {
  claude: Brain,
  chatgpt: Sparkles,
  gemini: Globe,
  perplexity: Search,
  elicit: Microscope,
  paperpal: FileText,
  consensus: FlaskConical,
  scispace: BookOpen,
  researchrabbit: Network,
};

const TIER_COLORS: Record<number, string> = {
  1: "bg-amber-100 text-amber-800 border-amber-300",
  2: "bg-blue-100 text-blue-800 border-blue-300",
  3: "bg-gray-100 text-gray-700 border-gray-300",
};

export default function AIToolsHub() {
  const { data: toolsConfig } = trpc.aiConnection.getToolsConfig.useQuery();
  const { data: connections, refetch: refetchConnections } = trpc.aiConnection.getConnections.useQuery();
  const upsertMutation = trpc.aiConnection.upsertConnection.useMutation();
  const deleteMutation = trpc.aiConnection.deleteConnection.useMutation();
  const testMutation = trpc.aiConnection.testConnection.useMutation();

  const [selectedTool, setSelectedTool] = useState<string | null>(null);
  const [apiKey, setApiKey] = useState("");
  const [model, setModel] = useState("");
  const [baseUrl, setBaseUrl] = useState("");
  const [dialogOpen, setDialogOpen] = useState(false);
  const [testingTool, setTestingTool] = useState<string | null>(null);

  const connectionMap = useMemo(() => {
    const map: Record<string, any> = {};
    connections?.forEach(c => { map[c.toolName] = c; });
    return map;
  }, [connections]);

  const handleSaveConnection = async () => {
    if (!selectedTool) return;
    try {
      await upsertMutation.mutateAsync({
        toolName: selectedTool as any,
        apiKey: apiKey || undefined,
        model: model || undefined,
        baseUrl: baseUrl || undefined,
        isActive: true,
      });
      toast.success("บันทึกการเชื่อมต่อสำเร็จ");
      refetchConnections();
      setDialogOpen(false);
      resetForm();
    } catch (e: any) {
      toast.error(`เกิดข้อผิดพลาด: ${e.message}`);
    }
  };

  const handleTestConnection = async (toolName: string) => {
    setTestingTool(toolName);
    const conn = connectionMap[toolName];
    try {
      const result = await testMutation.mutateAsync({
        toolName: toolName as any,
        apiKey: conn?.apiKey || undefined,
        model: conn?.model || undefined,
        baseUrl: conn?.baseUrl || undefined,
      });
      if (result.success) {
        toast.success(`${result.message} (${result.latencyMs}ms)`);
      } else {
        toast.error(`การทดสอบล้มเหลว: ${result.message}`);
      }
    } catch (e: any) {
      toast.error(`เกิดข้อผิดพลาด: ${e.message}`);
    } finally {
      setTestingTool(null);
    }
  };

  const handleDeleteConnection = async (id: number) => {
    try {
      await deleteMutation.mutateAsync({ id });
      toast.success("ลบการเชื่อมต่อสำเร็จ");
      refetchConnections();
    } catch (e: any) {
      toast.error(`เกิดข้อผิดพลาด: ${e.message}`);
    }
  };

  const openConfigDialog = (toolName: string) => {
    setSelectedTool(toolName);
    const conn = connectionMap[toolName];
    setApiKey(conn?.apiKey || "");
    setModel(conn?.model || "");
    setBaseUrl(conn?.baseUrl || "");
    setDialogOpen(true);
  };

  const resetForm = () => {
    setApiKey("");
    setModel("");
    setBaseUrl("");
    setSelectedTool(null);
  };

  const apiTools = toolsConfig?.filter(t => t.hasDirectAPI) || [];
  const researchTools = toolsConfig?.filter(t => !t.hasDirectAPI) || [];

  return (
    <DashboardLayout>
      <div className="container max-w-6xl py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground flex items-center gap-3">
            <Plug className="h-8 w-8 text-emerald-600" />
            AI Tools Integration Hub
          </h1>
          <p className="text-muted-foreground mt-2">
            เชื่อมต่อ AI Tools ภายนอกเพื่อเพิ่มประสิทธิภาพการวิจัย - เครื่องมือที่ไม่มี API จะใช้ระบบ Simulation Mode ผ่าน Built-in LLM
          </p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-emerald-100 rounded-lg">
                  <Zap className="h-5 w-5 text-emerald-600" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">เครื่องมือทั้งหมด</p>
                  <p className="text-2xl font-bold">{toolsConfig?.length || 0}</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-blue-100 rounded-lg">
                  <CheckCircle2 className="h-5 w-5 text-blue-600" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">เชื่อมต่อแล้ว (Direct API)</p>
                  <p className="text-2xl font-bold">{connections?.filter(c => c.apiKey && c.isActive).length || 0}</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-purple-100 rounded-lg">
                  <Brain className="h-5 w-5 text-purple-600" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Simulation Mode</p>
                  <p className="text-2xl font-bold">{researchTools.length}</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <Tabs defaultValue="api" className="space-y-6">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="api">LLM APIs ({apiTools.length})</TabsTrigger>
            <TabsTrigger value="research">Research Tools ({researchTools.length})</TabsTrigger>
          </TabsList>

          <TabsContent value="api" className="space-y-4">
            <p className="text-sm text-muted-foreground mb-4">
              เครื่องมือที่รองรับ Direct API - ใส่ API Key เพื่อเชื่อมต่อโดยตรง หรือใช้ Simulation Mode ผ่าน Built-in LLM
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {apiTools.map(tool => {
                const Icon = TOOL_ICONS[tool.name] || Plug;
                const conn = connectionMap[tool.name];
                const isConnected = conn?.apiKey && conn?.isActive;

                return (
                  <Card key={tool.name} className={`transition-all ${isConnected ? "border-emerald-300 bg-emerald-50/30" : ""}`}>
                    <CardHeader className="pb-3">
                      <div className="flex items-start justify-between">
                        <div className="flex items-center gap-3">
                          <div className={`p-2 rounded-lg ${isConnected ? "bg-emerald-100" : "bg-gray-100"}`}>
                            <Icon className={`h-5 w-5 ${isConnected ? "text-emerald-600" : "text-gray-500"}`} />
                          </div>
                          <div>
                            <CardTitle className="text-base">{tool.displayName}</CardTitle>
                            <CardDescription className="text-xs mt-1">{tool.description}</CardDescription>
                          </div>
                        </div>
                        <Badge className={TIER_COLORS[tool.tier]} variant="outline">
                          Tier {tool.tier}
                        </Badge>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <div className="flex flex-wrap gap-1 mb-3">
                        {tool.capabilities.slice(0, 3).map(cap => (
                          <Badge key={cap} variant="secondary" className="text-xs">
                            {cap.replace(/_/g, " ")}
                          </Badge>
                        ))}
                      </div>
                      <div className="flex items-center gap-2">
                        {isConnected ? (
                          <>
                            <Badge variant="outline" className="bg-emerald-50 text-emerald-700 border-emerald-300">
                              <CheckCircle2 className="h-3 w-3 mr-1" /> Connected
                            </Badge>
                            <span className="text-xs text-muted-foreground">{conn?.model || tool.defaultModel}</span>
                          </>
                        ) : (
                          <Badge variant="outline" className="bg-gray-50 text-gray-600">
                            <XCircle className="h-3 w-3 mr-1" /> Not Connected
                          </Badge>
                        )}
                      </div>
                      <div className="flex gap-2 mt-3">
                        <Button size="sm" variant="outline" onClick={() => openConfigDialog(tool.name)}>
                          <Key className="h-3 w-3 mr-1" /> {isConnected ? "แก้ไข" : "ตั้งค่า"}
                        </Button>
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => handleTestConnection(tool.name)}
                          disabled={testingTool === tool.name}
                        >
                          {testingTool === tool.name ? (
                            <Loader2 className="h-3 w-3 mr-1 animate-spin" />
                          ) : (
                            <Zap className="h-3 w-3 mr-1" />
                          )}
                          ทดสอบ
                        </Button>
                        <Button size="sm" variant="ghost" asChild>
                          <a href={tool.websiteUrl} target="_blank" rel="noopener noreferrer">
                            <ExternalLink className="h-3 w-3" />
                          </a>
                        </Button>
                        {isConnected && (
                          <Button
                            size="sm"
                            variant="ghost"
                            className="text-red-500 hover:text-red-700"
                            onClick={() => conn?.id && handleDeleteConnection(conn.id)}
                          >
                            ลบ
                          </Button>
                        )}
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </TabsContent>

          <TabsContent value="research" className="space-y-4">
            <p className="text-sm text-muted-foreground mb-4">
              เครื่องมือวิจัยเฉพาะทาง - ใช้ Simulation Mode ผ่าน Built-in LLM (ไม่ต้องใส่ API Key) พร้อมลิงก์ไปยังเว็บไซต์จริงเพื่อใช้งานเต็มรูปแบบ
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {researchTools.map(tool => {
                const Icon = TOOL_ICONS[tool.name] || Plug;

                return (
                  <Card key={tool.name} className="border-purple-200 bg-purple-50/20">
                    <CardHeader className="pb-3">
                      <div className="flex items-start justify-between">
                        <div className="flex items-center gap-3">
                          <div className="p-2 bg-purple-100 rounded-lg">
                            <Icon className="h-5 w-5 text-purple-600" />
                          </div>
                          <div>
                            <CardTitle className="text-base">{tool.displayName}</CardTitle>
                            <CardDescription className="text-xs mt-1">{tool.description}</CardDescription>
                          </div>
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <div className="flex flex-wrap gap-1 mb-3">
                        {tool.capabilities.map(cap => (
                          <Badge key={cap} variant="secondary" className="text-xs">
                            {cap.replace(/_/g, " ")}
                          </Badge>
                        ))}
                      </div>
                      <Badge variant="outline" className="bg-purple-50 text-purple-700 border-purple-300 mb-3">
                        <Brain className="h-3 w-3 mr-1" /> Simulation Mode (พร้อมใช้งาน)
                      </Badge>
                      <div className="flex gap-2 mt-2">
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => handleTestConnection(tool.name)}
                          disabled={testingTool === tool.name}
                        >
                          {testingTool === tool.name ? (
                            <Loader2 className="h-3 w-3 mr-1 animate-spin" />
                          ) : (
                            <Zap className="h-3 w-3 mr-1" />
                          )}
                          ทดสอบ
                        </Button>
                        <Button size="sm" variant="ghost" asChild>
                          <a href={tool.websiteUrl} target="_blank" rel="noopener noreferrer">
                            <ExternalLink className="h-3 w-3 mr-1" /> เว็บไซต์
                          </a>
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </TabsContent>
        </Tabs>

        {/* Configuration Dialog */}
        <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
          <DialogContent className="sm:max-w-md">
            <DialogHeader>
              <DialogTitle className="flex items-center gap-2">
                <Key className="h-5 w-5" />
                ตั้งค่าการเชื่อมต่อ {selectedTool && toolsConfig?.find(t => t.name === selectedTool)?.displayName}
              </DialogTitle>
              <DialogDescription>
                ใส่ API Key เพื่อเชื่อมต่อโดยตรง หรือปล่อยว่างเพื่อใช้ Simulation Mode
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-4">
              <div>
                <Label htmlFor="apiKey">API Key</Label>
                <Input
                  id="apiKey"
                  type="password"
                  value={apiKey}
                  onChange={e => setApiKey(e.target.value)}
                  placeholder="sk-... หรือ AIza..."
                />
              </div>
              <div>
                <Label htmlFor="model">Model (ไม่บังคับ)</Label>
                <Input
                  id="model"
                  value={model}
                  onChange={e => setModel(e.target.value)}
                  placeholder={selectedTool ? toolsConfig?.find(t => t.name === selectedTool)?.defaultModel || "" : ""}
                />
              </div>
              <div>
                <Label htmlFor="baseUrl">Base URL (ไม่บังคับ)</Label>
                <Input
                  id="baseUrl"
                  value={baseUrl}
                  onChange={e => setBaseUrl(e.target.value)}
                  placeholder={selectedTool ? toolsConfig?.find(t => t.name === selectedTool)?.defaultBaseUrl || "" : ""}
                />
              </div>
              <div className="flex gap-2 justify-end">
                <Button variant="outline" onClick={() => setDialogOpen(false)}>ยกเลิก</Button>
                <Button onClick={handleSaveConnection} disabled={upsertMutation.isPending}>
                  {upsertMutation.isPending ? <Loader2 className="h-4 w-4 mr-2 animate-spin" /> : null}
                  บันทึก
                </Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      </div>
    </DashboardLayout>
  );
}
