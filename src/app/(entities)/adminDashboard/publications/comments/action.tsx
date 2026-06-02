'use server';

import { prisma } from '@/lib/prisma';

export async function getComments(publicationId:string, page = 1, pageSize:number) {
    const pId = BigInt(publicationId);
  const [comments, total] = await Promise.all([
    prisma.publicationComment.findMany({
      where:{
        publicationId: pId,
      },
      skip: (page - 1) * pageSize,
      take: pageSize,
    }),
    prisma.publicationComment.count({ 
     where:{
        publicationId: pId,
      }, }),
  ]);

  return { comments, total };
}


