import DashboardLayout from "@/components/dashboard/DashboardLayout";

export const instant = false;

export default function Layout({ children }) {
  return <DashboardLayout>{children}</DashboardLayout>;
}