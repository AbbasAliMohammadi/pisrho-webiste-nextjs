'use server';

import { prisma } from '@/lib/prisma';

export async function getDocuments(productId:string, page = 1, pageSize:number) {
    const pId = BigInt(productId);
  const [documents, total] = await Promise.all([
    prisma.document.findMany({
      where:{
        productId: pId,
      },
      skip: (page - 1) * pageSize,
      take: pageSize,
    }),
    prisma.document.count({ 
     where:{
        productId: pId,
      }, }),
  ]);

  return { documents, total };
}


