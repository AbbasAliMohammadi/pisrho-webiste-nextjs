import prisma from '@/lib/prisma';

export async function getAddresses() {
  return await prisma.address.findMany({
    include: {
      branch: {
        select: {
          name: true, // Assuming `CompanyBranch` has a `name` field
        },
      },
    },
  });
}

export async function getPublicationCategory() {
  return await prisma.publicationCategory.findMany();
}

export async function getAfterSaleService(page: number = 1, limit: number = 10) {
  const skip = (page - 1) * limit;
  const [afterSaleService, total] = await Promise.all([
    prisma.afterSalesService.findMany({
      skip,
      take: limit,
      orderBy: { createdDate: 'desc' },
    }),
    prisma.afterSalesService.count(),
  ]);

  return {
    afterSaleService,
    total,
    totalPages: Math.ceil(total / limit),
    currentPage: page,
  };
}
