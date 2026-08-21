import { existsSync } from "node:fs";
import { join } from "node:path";
import { PrismaClient, LessonKind, Role, Interval, SubStatus } from "@prisma/client";
import bcrypt from "bcryptjs";
import { catalog, unsplash } from "./catalog";

function thumb(slug: string, photo: string) {
  if (photo.startsWith("/")) return photo;
  if (existsSync(join(process.cwd(), "public", "cards", `${slug}.jpg`))) return `/cards/${slug}.jpg`;
  return unsplash(photo, 400, 600);
}

function backdrop(slug: string, photo: string) {
  if (slug === "rotina-com-deus") return "/hero-antes.jpg";
  if (photo.startsWith("/")) return photo;
  return unsplash(photo, 1600, 900);
}

const prisma = new PrismaClient();

const VIDEOS = [
  "https://www.youtube.com/watch?v=u_Deg0WRZ9E",
  "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4",
  "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/Sintel.mp4",
  "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/TearsOfSteel.mp4",
  "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4",
  "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4",
];

async function main() {
  await prisma.communityLike.deleteMany();
  await prisma.prayerMark.deleteMany();
  await prisma.communityReply.deleteMany();
  await prisma.communityPost.deleteMany();
  await prisma.comment.deleteMany();
  await prisma.progress.deleteMany();
  await prisma.lesson.deleteMany();
  await prisma.course.deleteMany();
  await prisma.category.deleteMany();
  await prisma.subscription.deleteMany();
  await prisma.plan.deleteMany();
  await prisma.user.deleteMany();

  const adminHash = await bcrypt.hash("admin123", 10);
  const alunoHash = await bcrypt.hash("aluno123", 10);
  const livreHash = await bcrypt.hash("livre123", 10);

  const admin = await prisma.user.create({
    data: {
      name: "Marcelo Hayashi",
      email: "admin@lumen.dev",
      passwordHash: adminHash,
      role: Role.ADMIN,
    },
  });

  const aluno = await prisma.user.create({
    data: {
      name: "Ana Souza",
      email: "aluno@lumen.dev",
      passwordHash: alunoHash,
      role: Role.MEMBER,
    },
  });

  await prisma.user.create({
    data: {
      name: "João Livre",
      email: "livre@lumen.dev",
      passwordHash: livreHash,
      role: Role.MEMBER,
    },
  });

  const mensal = await prisma.plan.create({
    data: {
      name: "Mensal",
      slug: "mensal",
      description: "Acesso completo à catálogo, novos cursos todo mês. Cancele quando quiser.",
      priceCents: 4900,
      interval: Interval.month,
      active: true,
    },
  });

  await prisma.plan.create({
    data: {
      name: "Anual",
      slug: "anual",
      description: "Dois meses de presente. O melhor custo para quem vai estudar de verdade.",
      priceCents: 39900,
      interval: Interval.year,
      active: true,
    },
  });

  const periodEnd = new Date();
  periodEnd.setMonth(periodEnd.getMonth() + 1);

  await prisma.subscription.create({
    data: {
      userId: aluno.id,
      planId: mensal.id,
      status: SubStatus.active,
      currentPeriodEnd: periodEnd,
    },
  });

  let videoIdx = 0;

  for (let i = 0; i < catalog.length; i++) {
    const cat = catalog[i];
    const category = await prisma.category.create({
      data: { name: cat.name, slug: cat.slug, sortOrder: i },
    });

    for (const course of cat.courses) {
      const created = await prisma.course.create({
        data: {
          title: course.title,
          slug: course.slug,
          synopsis: course.synopsis,
          thumbnailUrl: thumb(course.slug, course.photo),
          backdropUrl: backdrop(course.slug, course.photo),
          categoryId: category.id,
          published: true,
        },
      });

      const createdLesson = await prisma.lesson.create({
        data: {
          courseId: created.id,
          title: course.title,
          description: course.synopsis,
          sortOrder: 0,
          kind: LessonKind.VIDEO,
          fileUrl: VIDEOS[videoIdx % VIDEOS.length],
          durationSeconds: 535,
          published: true,
        },
      });
      videoIdx++;

      if (course.slug === "rotina-com-deus") {
        await prisma.progress.create({
          data: {
            userId: aluno.id,
            lessonId: createdLesson.id,
            positionSeconds: 92,
            completed: false,
          },
        });
      }
      if (course.slug === "devocional-14-08") {
        await prisma.progress.create({
          data: {
            userId: aluno.id,
            lessonId: createdLesson.id,
            positionSeconds: 210,
            completed: false,
          },
        });
      }
    }
  }

  const videoLesson = await prisma.lesson.findFirst({
    where: {
      published: true,
      kind: LessonKind.VIDEO,
      course: { slug: "rotina-com-deus" },
    },
    orderBy: { sortOrder: "asc" },
  });

  if (videoLesson) {
    const twoHoursAgo = new Date(Date.now() - 2 * 60 * 60 * 1000);
    const oneHourAgo = new Date(Date.now() - 60 * 60 * 1000);
    const twentyMinAgo = new Date(Date.now() - 20 * 60 * 1000);

    await prisma.comment.create({
      data: {
        lessonId: videoLesson.id,
        userId: aluno.id,
        body: "Aula clara e direta. Comecei a rotina de manhã e já mudou o tom do meu dia.",
        createdAt: twoHoursAgo,
      },
    });
    await prisma.comment.create({
      data: {
        lessonId: videoLesson.id,
        userId: admin.id,
        body: "Bom ponto de partida. Na próxima atualização vamos incluir um guia de 7 dias.",
        createdAt: oneHourAgo,
      },
    });
    await prisma.comment.create({
      data: {
        lessonId: videoLesson.id,
        userId: aluno.id,
        body: "Vale o replay dos últimos três minutos. Levei para o meu grupo.",
        createdAt: twentyMinAgo,
      },
    });
  }

  console.log("Lumen seed ok");
  console.log("Admin:", admin.email, "admin123");
  console.log("Aluno:", aluno.email, "aluno123");
  console.log("Livre: livre@lumen.dev / livre123");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
