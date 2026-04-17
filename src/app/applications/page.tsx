import { DashboardLayout } from "@/components/layout/DashboardLayout";
import ApplicationsPage from "@/components/applications/ApplicationsPage";

export default function Page() {
    return (
        <DashboardLayout title="Applications">
            <ApplicationsPage />
        </DashboardLayout>
    );
}
