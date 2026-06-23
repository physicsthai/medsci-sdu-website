import DashboardLayout from "@/components/DashboardLayout";
import ToolsDirectory from "@/components/ToolsDirectory";

export default function ToolsPage() {
  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold">Research Tools & Databases</h1>
          <p className="text-muted-foreground mt-1">
            รวมเครื่องมือวิจัยและฐานข้อมูลฟรีสำหรับการพัฒนาอาหารเสริมเชิงอุตสาหกรรม
          </p>
        </div>
        <ToolsDirectory />
      </div>
    </DashboardLayout>
  );
}
