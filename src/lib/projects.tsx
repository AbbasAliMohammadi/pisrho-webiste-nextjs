import { prisma } from '@/lib/prisma'

export async function getProjects(page: number = 1, limit: number = 6) {
  const skip = (page - 1) * limit;
  const [projects, total] = await Promise.all([
    prisma.projectAndCustomer.findMany({
      skip,
      take: limit,
      orderBy: { createdDate: 'desc' },
    }),
    prisma.projectAndCustomer.count(),
  ]);

  return {
    projects,
    total,
    totalPages: Math.ceil(total / limit),
    currentPage: page,
  };
}
