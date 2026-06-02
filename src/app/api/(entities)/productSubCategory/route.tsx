import { NextRequest, NextResponse } from 'next/server';
import { unlink, writeFile } from 'fs/promises';
import fs from 'fs';
import path from 'path';
import {prisma} from "@/lib/prisma"; // adjust import if needed

export async function POST(req: Request) { 
  const formData = await req.formData();
  const name = formData.get('name') as string;
  const description = formData.get('description') as string;
  const categoryId = formData.get('categoryId') as string;
  const file = formData.get('image') as File;

  if (!name || !file) {
    return NextResponse.json({ error: 'Missing name or image' }, { status: 400 });
  }
  if(file && file.size > 1.5 * 1024 *1024){
     return NextResponse.json({ error: 'image size should be less then 1.5 MB' }, { status: 500 });
  }

  try {
    const arrayBuffer = await file.arrayBuffer();
    const uint8Array = new Uint8Array(arrayBuffer); // ✅ Use Uint8Array

    const fileName = `${Date.now()}-${file.name}`;
    const filePath = path.join(process.cwd(), 'public', 'images','productSubCategory', fileName);

    await writeFile(filePath, uint8Array); // ✅ No Buffer used

    await prisma.productSubCategory.create({
      data: {
        name,
        image:fileName,
        description,
        categoryId:BigInt(categoryId),
      },
    });

    return NextResponse.json({ error: 'successfully created' }, { status: 201 });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to create category' }, { status: 500 });
  }
  
}
export async function PUT(req: Request) {
  const formData = await req.formData();
  const id = formData.get('id') as string;
  const name = formData.get('name') as string;
  const description = formData.get('description') as string;
  const file = formData.get('image') as File | null;

  if (!id || !name) {
    return NextResponse.json({ error: 'Missing id or name' }, { status: 400 });
  }

  try {
    const existing = await prisma.productSubCategory.findUnique({
      where: { id: parseInt(id) },
    });

    if (!existing) {
      return NextResponse.json({ error: 'sub category not found' }, { status: 404 });
    }

    let fileName: string | undefined;

    // If a new image is uploaded
    if (file && file.size < 1.5 * 1024 * 1024) {
      // Remove old image file
      const oldImagePath = path.join(process.cwd(), 'public', 'images', 'productSubCategory', existing.image);
      await unlink(oldImagePath).catch(() => {
        console.warn(`Failed to delete old image: ${existing.image}`);
      });

      const arrayBuffer = await file.arrayBuffer();
      const uint8Array = new Uint8Array(arrayBuffer);

      fileName = `${Date.now()}-${file.name}`;
      const filePath = path.join(process.cwd(), 'public', 'images', 'productSubCategory', fileName);
      await writeFile(filePath, uint8Array);
    }else{
        return NextResponse.json({ error: 'image size should be less then 1.5 MB' }, { status: 500 });
    }

    const updated = await prisma.productSubCategory.update({
      where: { id: parseInt(id) },
      data: {
        name,
        description,
        ...(fileName && { image: fileName }),
      },
    });

    return NextResponse.json({ error: 'successfully updated' }, { status: 201 });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to update category' }, { status: 500 });
  }
}


export async function DELETE(req: Request) {
  const { id } = await req.json();

  if (!id) {
    return NextResponse.json({ error: 'Missing id' }, { status: 400 });
  }

  try {
    const category = await prisma.productSubCategory.findUnique({
      where: { id: parseInt(id) },
      include:{
       products:true
      }
    });

    if (!category) {
      return NextResponse.json({ error: 'Category not found' }, { status: 404 });
    }

    if (category.products.length > 0) {
      return NextResponse.json(
        { error: 'Please delete products before deleting this category.' },
        { status: 400 }
      );
    }

    const imagePath = path.join(process.cwd(), 'public', 'images', 'productSubCategory', category.image);
      if (fs.existsSync(imagePath)) {
                try {
                    await unlink(imagePath);
                } catch (err) {
                    console.warn(`Failed to delete image: ${category.image}`, err);
                }
                }

    await prisma.productSubCategory.delete({
      where: { id: parseInt(id) },
    });

    return NextResponse.json({ message: 'Successfully deleted' });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to delete category' }, { status: 500 });
  }
}