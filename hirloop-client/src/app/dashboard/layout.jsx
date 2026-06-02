import { DashboardSidebar } from "@/components/dashboard/DashboardSidebar";

export default function DashboardLayout({ children }) {
  return (
    <div className="flex min-h-[40vh]  items-center mt-10 container mx-auto">
      <DashboardSidebar />
      <div className="container mx-auto flex-1">{children}</div>
    </div>
  );
}
