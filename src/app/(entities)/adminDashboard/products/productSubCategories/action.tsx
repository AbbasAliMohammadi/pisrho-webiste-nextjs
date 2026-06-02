'use server';

import { prisma } from '@/lib/prisma';
import { NextResponse } from 'next/server';
import { writeFile } from 'fs/promises';
import path from 'path';

export async function getSubCategories(search = '', page = 1, pageSize:number, id :string){
   const catId = BigInt(id);
   const where = {
      categoryId: catId,
      ...(search && {
        OR: [
          {
            name: {
              contains: search,
            },
          },
        ],
      }),
    };

  const [productSubCategories, total] = await Promise.all([
    prisma.productSubCategory.findMany({
      where,
      skip: (page - 1) * pageSize,
      take: pageSize,
    }),
    prisma.productSubCategory.count({ 
      where:{
        categoryId: catId,
      }
    }
    ),
  ]);

  return { productSubCategories, total };
}

export async function getAllSubCategories(){
  const subCategories = await prisma.productSubCategory.findMany();
  return subCategories;
}

export async function getProductSubCategory(id: string) {
  const pId = BigInt(id);
  const data = await prisma.productSubCategory.findUnique({ where: { id:pId },include:{category:true} })
  const subCategory={
    id:data?.id.toString(),
    name:data?.name,
    description:data?.description,
    categoryId:data?.categoryId.toString(),
  }
  return subCategory;
}

