import DashboardLayout from "@/components/DashboardLayout";
import ResearchWorkflow from "@/components/ResearchWorkflow";

export default function ResearchWorkflowPage() {
  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold">Research Workflow สู่ Q1 Publication</h1>
          <p className="text-muted-foreground mt-1">
            ขั้นตอนการเตรียมบทความวิจัยด้วย AI Tools สำหรับตีพิมพ์ในวารสาร Q1 ระดับนานาชาติ
          </p>
        </div>
        <ResearchWorkflow />
      </div>
    </DashboardLayout>
  );
}
