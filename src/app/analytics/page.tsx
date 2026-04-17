import { DashboardLayout } from "@/components/layout/DashboardLayout";
import AnalyticsPage from "@/components/analytics/AnalyticsPage";

export default function Page() {
    return (
        <DashboardLayout title="Analytics">
            <AnalyticsPage />
        </DashboardLayout>
    );
}
