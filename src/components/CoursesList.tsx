import { getCourses } from "@/lib/supabase";
import CourseCard from "./CourseCard";

export default async function CoursesList() {
  const courses = await getCourses();

  return (
    <>
      {courses.map((course, index) => (
        <CourseCard
          key={course.id}
          course={course}
          index={index}
        />
      ))}
    </>
  );
}
