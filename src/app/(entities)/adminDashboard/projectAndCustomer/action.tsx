'use server';

import { prisma } from '@/lib/prisma';
import { number } from 'zod';

export async function getProjetsAndCustomers(search = '', page = 1, pageSize: number){
    const where = search
    ? { OR: [{ title: { contains: search } }] }
    : {};
  const [projects, total] = await Promise.all([
    prisma.projectAndCustomer.findMany({
      where,
      skip: (page - 1) * pageSize,
      take: pageSize,
    }),
    prisma.projectAndCustomer.count({ where }),
  ]);

  return { projects, total };
}

export async function getProjetAndCustomer(id: string) {
  const pId = BigInt(id);
  const data = await prisma.projectAndCustomer.findUnique({ where: { id:pId } })
  const project={
    id:data?.id.toString(),
    title:data?.title,
    description:data?.description,
    photo:data?.photo
  }
  return project;
}

