/**
 * Course detail and lesson player route (/learn/[courseId]).
 * TODO: Fetch course modules, lessons, video player, and checkpoint quizzes.
 */
export default async function CourseDetailPage({
  params,
}: {
  params: Promise<{ courseId: string }>;
}) {
  const { courseId } = await params;

  return (
    <main>
      <h1>Course: {courseId}</h1>
    </main>
  );
}
