'use server';

import { prisma } from '@/lib/prisma';

export async function getPublicationCategories(page = 1, pageSize = 10, search = '') {
  const where = search ? { name: { contains: search } } : {};

  const [categories, total] = await Promise.all([
    prisma.publicationCategory.findMany({
      where,
      skip: (page - 1) * pageSize,
      take: pageSize,
      orderBy: { createdDate: 'desc' },
      include: { _count: { select: { publication: true } } },
    }),
    prisma.publicationCategory.count({ where }),
  ]);

  return { categories, total };
}

export async function getPublicationCategory(id: string) {
  const categoryId = BigInt(id);
  const category = await prisma.publicationCategory.findUnique({
    where: { id: categoryId },
    include: { _count: { select: { publication: true } } },
  });

  if (!category) return null;

  return {
    ...category,
    id: category.id.toString(),
  };
}

export async function getPublicationsByCategory(categoryId: string, page = 1, pageSize = 10, search = '') {
  const cId = BigInt(categoryId);
  const where = {
    publicationCategoryId: cId,
    ...(search ? { title: { contains: search } } : {}),
  };

  const [publications, total] = await Promise.all([
    prisma.publication.findMany({
      where,
      skip: (page - 1) * pageSize,
      take: pageSize,
      orderBy: { createdDate: 'desc' },
    }),
    prisma.publication.count({ where }),
  ]);

  return { publications, total };
}

export async function getPublication(id: string) {
  const pId = BigInt(id);
  const data = await prisma.publication.findUnique({
    where: { id: pId },
    include: { publicationTitles: true },
  });

  return {
    id: data?.id.toString(),
    title: data?.title,
    description: data?.description,
    photo: data?.photo,
    categoryId: data?.publicationCategoryId,
    publicationTitles: data?.publicationTitles.map((title) => ({
      id: title.id.toString(),
      title: title.title,
      photo: title.photo,
    })),
  };
}


