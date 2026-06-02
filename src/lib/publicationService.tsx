import prisma from './prisma';

export async function getPaginatedPublications(page: number, size: number, categoryId: number) {
  const skip = (page - 1) * size;

  const [items, total] = await Promise.all([
    prisma.publication.findMany({
      skip,
      take: size,
      orderBy: { createdDate: 'desc' },
    }),
    prisma.publication.count({
    //   where: { categoryId },
    }),
  ]);

  return {
    publications: items,
    totalPages: Math.ceil(total / size),
  };
}
