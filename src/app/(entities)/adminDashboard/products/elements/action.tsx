'use server';

import { prisma } from '@/lib/prisma';

export async function getElements(productId:string, page = 1, pageSize:number) {
    const pId = BigInt(productId);
  const [elements, total] = await Promise.all([
    prisma.productElement.findMany({
      where:{
        productId: pId,
      },
      skip: (page - 1) * pageSize,
      take: pageSize,
    }),
    prisma.productElement.count({ 
     where:{
        productId: pId,
      }, }),
  ]);

  return { elements, total };
}

export async function getElement(id: string) {
  const pId = BigInt(id);
  const data = await prisma.productElement.findUnique({ where: { id:pId },include:{product:true,productFeatures:true} });
  const element={
    id:data?.id.toString(),
    name:data?.title,
    productId:data?.productId.toString(),
    productFeatures: data?.productFeatures.map(feature => ({
      id: feature.id.toString(),
      featureName: feature.featureName,
      value: feature.value,
    })),

  }
  return element;
}
