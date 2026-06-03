import { Suspense } from "react";
import DashboardShell from "@/components/DashboardShell";
import CoursesList from "@/components/CoursesList";
import CourseSkeleton from "@/components/CourseSkeleton";

// Force dynamic rendering so that database fetches are always fresh
export const dynamic = "force-dynamic";

export default function Home() {
  return (
    <DashboardShell
      bentoGrid={
        <Suspense fallback={<CourseSkeleton />}>
          <CoursesList />
        </Suspense>
      }
    />
  );
}
