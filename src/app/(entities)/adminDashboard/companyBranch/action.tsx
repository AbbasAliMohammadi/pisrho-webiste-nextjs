'use server';
import { prisma } from '@/lib/prisma';

export async function getCompanyBranches(search = '', page = 1, pageSize = 10) {
  const where = search
    ? { OR: [{ name: { contains: search } }] }
    : {};

  const [companyBranches, total] = await Promise.all([
    prisma.companyBranch.findMany({
      where,
      skip: (page - 1) * pageSize,
      take: pageSize,
      orderBy: { name: 'asc' },
      include: {
        _count: { select: { addresses: true } },
      },
    }),
    prisma.companyBranch.count({ where }),
  ]);

  return { companyBranches, total };
}

export async function getCompanyBranchById(id: string) {
  const branch = await prisma.companyBranch.findUnique({
    where: { id: BigInt(id) },
    include: {
      addresses: { orderBy: { id: 'desc' } },
    },
  });

  if (!branch) return null;

  return {
    id: branch.id.toString(),
    name: branch.name,
    addresses: branch.addresses.map((address) => ({
      id: address.id.toString(),
      email: address.email,
      phone: address.phone,
      address: address.address,
      latitude: address.latitude,
      longitude: address.longitude,
    })),
  };
}
