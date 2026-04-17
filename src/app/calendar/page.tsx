import { DashboardLayout } from "@/components/layout/DashboardLayout";
import CalendarPage from "@/components/calendar/CalendarPage";

export const metadata = { title: "Calendar – Trackr" };

export default function Page() {
    return (
        <DashboardLayout>
            <CalendarPage />
        </DashboardLayout>
    );
}
