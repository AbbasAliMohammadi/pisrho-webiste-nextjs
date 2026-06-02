'use server';
import { prisma } from '@/lib/prisma';

export async function getAfterSaleServices(search = '', page = 1, pageSize:number){
    const where = search
    ? { OR: [{ title: { contains: search } }] }
    : {};

  const [affterSaleServices, total] = await Promise.all([
    prisma.afterSalesService.findMany({
      where,
      skip: (page - 1) * pageSize,
      take: pageSize,
    }),
    prisma.afterSalesService.count({ where }),
  ]);

  return { affterSaleServices, total };
}



export async function getAfterSaleService(id: string) {
  const pId = BigInt(id);
  const data = await prisma.afterSalesService.findUnique({ where: { id:pId }})
  const afterSalesService={
    id:data?.id.toString(),
    title:data?.title,
    description:data?.description,
    photo:data?.photo
  }
  return afterSalesService;
}

