'use server';

import { prisma } from '@/lib/prisma';

export async function getProducts(search = '', page = 1, pageSize:number) {
  const where = search
    ? { OR: [{ name: { contains: search } }, { email: { contains: search } }] }
    : {};

  const [products, total] = await Promise.all([
    prisma.product.findMany({
      where,
      skip: (page - 1) * pageSize,
      take: pageSize,
    }),
    prisma.product.count({ where }),
  ]);

  return { products, total };
}

export async function getProduct(id: string) {
  const pId = BigInt(id);
  const data = await prisma.product.findUnique({ where: { id:pId },include:{subCategory:true,productElements:true}});
  const product={
    id:data?.id.toString(),
    name:data?.name,
    model:data?.model,
    description:data?.description,
    photo:data?.photo,
    subCategoryId:data?.subCategoryId.toString(),
    productElements: data?.productElements.map(element => ({
      id: element.id.toString(),
      title: element.title
    })),
  }
  return product;
}
