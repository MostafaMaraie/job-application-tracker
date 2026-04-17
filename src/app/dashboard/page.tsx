import { DashboardLayout } from "@/components/layout/DashboardLayout";
import DashboardPage from "@/components/dashboard/DashboardPage";

export default function Page() {
    return (
        <DashboardLayout title="Dashboard">
            <DashboardPage />
        </DashboardLayout>
    );
}
