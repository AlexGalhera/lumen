import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";
import { userCanWatch } from "@/lib/subscription";
import { AppHeader } from "@/components/header";
import { HeroBanner } from "@/components/hero-banner";
import { CourseRow } from "@/components/course-row";
import { ContinueRow } from "@/components/continue-row";
import { CommunityCard } from "@/components/community-card";

export const metadata = { title: "Início" };

export default async function BrowsePage() {
  const session = await auth();
  const userId = session!.user.id;
  const canWatch = await userCanWatch(userId, session!.user.role);

  const [categories, featured, continueItems] = await Promise.all([
    prisma.category.findMany({
      orderBy: { sortOrder: "asc" },
      include: {
        courses: {
          where: { published: true },
          orderBy: { createdAt: "asc" },
        },
      },
    }),
    prisma.course.findFirst({
      where: { published: true, slug: "rotina-com-deus" },
      include: { lessons: { where: { published: true }, orderBy: { sortOrder: "asc" }, take: 1 } },
    }),
    prisma.progress.findMany({
      where: { userId, completed: false },
      orderBy: { updatedAt: "desc" },
      take: 8,
      include: { lesson: { include: { course: true } } },
    }),
  ]);

  const hero =
    featured ??
    (await prisma.course.findFirst({
      where: { published: true },
      include: { lessons: { where: { published: true }, orderBy: { sortOrder: "asc" }, take: 1 } },
    }));

  return (
    <div className="min-h-screen pb-16">
      <AppHeader />
      {hero && (
        <HeroBanner
          course={hero}
          firstLessonId={hero.lessons[0]?.id}
          canWatch={canWatch}
        />
      )}
      <div className="relative z-10 space-y-8 pt-2">
        <ContinueRow items={continueItems} />
        {categories.map((cat) => (
          <CourseRow key={cat.id} title={cat.name} courses={cat.courses} />
        ))}
        <CommunityCard />
      </div>
    </div>
  );
}
