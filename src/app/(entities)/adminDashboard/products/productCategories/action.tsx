'use server';

import { prisma } from '@/lib/prisma';
import { NextResponse } from 'next/server';
import { writeFile } from 'fs/promises';
import path from 'path';

export async function getCategories(search = '', page = 1, pageSize:number) {
  const where = search
    ? { OR: [{ name: { contains: search } }] }
    : {};

  const [productCategories, total] = await Promise.all([
    prisma.productCategory.findMany({
      where,
      skip: (page - 1) * pageSize,
      take: pageSize,
    }),
    prisma.productCategory.count({ where }),
  ]);

  return { productCategories, total };
}

export async function getProductCategory(id: string) {
  const pId = BigInt(id);
  const data = await prisma.productCategory.findUnique({ where: { id:pId } })
  const category={
    id:data?.id.toString(),
    name:data?.name
  }
  return category;
}

export async function createProductCategory(req: Request) {
  const formData = await req.formData();
  const name = formData.get('name') as string;
  const file = formData.get('image') as File;
  if (!name || !file) {
      return NextResponse.json({ error: 'Missing name or image' }, { status: 400 });
    }
  
   try {
      const arrayBuffer = await file.arrayBuffer();
      const uint8Array = new Uint8Array(arrayBuffer); // ✅ Use Uint8Array
  
      const fileName = `${Date.now()}-${file.name}`;
      const filePath = path.join(process.cwd(), 'public', 'images','productCategory', fileName);
  
      await writeFile(filePath, uint8Array); // ✅ No Buffer used
  
      await prisma.productCategory.create({
        data: {
          name,
          image:fileName
        },
      });
  
      return NextResponse.json({ error: 'successfully created' }, { status: 201 });
    } catch (error) {
      return NextResponse.json({ error: 'Failed to create category' }, { status: 500 });
    }
}

export async function updateUser(id: string, data: any) {
  return prisma.user.update({ where: { id }, data });
}
