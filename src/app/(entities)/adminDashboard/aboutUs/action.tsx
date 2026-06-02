'use server';
import { prisma } from '@/lib/prisma';

export async function getAboutUsEntries(search = '', page = 1, pageSize = 10){
  const where = search
    ? { OR: [{ title: { contains: search } }, { description: { contains: search } }] }
    : {};

  const [aboutUsEntries, total] = await Promise.all([
    prisma.aboutUs.findMany({
      where,
      skip: (page - 1) * pageSize,
      take: pageSize,
      orderBy: { createdDate: 'desc' },
    }),
    prisma.aboutUs.count({ where }),
  ]);

  return { aboutUsEntries, total };
}

export async function getAboutUsById(id: string) {
  const aboutUs = await prisma.aboutUs.findUnique({
    where: { id: BigInt(id) },
  });

  if (!aboutUs) return null;

  return {
    id: aboutUs.id.toString(),
    title: aboutUs.title,
    description: aboutUs.description,
    file: aboutUs.file,
  };
}
