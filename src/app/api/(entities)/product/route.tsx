import { NextRequest, NextResponse } from 'next/server';
import { unlink, writeFile } from 'fs/promises';
import fs from 'fs';
import path from 'path';
import {prisma} from "@/lib/prisma"; // adjust import if needed

export async function POST(req: Request) { 
  const formData = await req.formData();
  const name = formData.get('name') as string;
  const model = formData.get('model') as string;
  const description = formData.get('description') as string;
  const photo = formData.get('photo') as File;
  const subCategoryId = formData.get('subCategoryId') as string;

   if (!name || !model || !subCategoryId || (photo && !(photo instanceof File))) {
    return NextResponse.json({ error: 'Missing required field' }, { status: 400 });
  }
  if(photo && photo.size > 1.5 * 1024 *1024){
     return NextResponse.json({ error: 'image size should be less then 1.5 MB' }, { status: 500 });
  }

  try {
    const arrayBuffer = await photo.arrayBuffer();
    const uint8Array = new Uint8Array(arrayBuffer); // ✅ Use Uint8Array

    const fileName = `${Date.now()}-${photo.name}`;
    const filePath = path.join(process.cwd(), 'public', 'images','product', fileName);

    await writeFile(filePath, uint8Array); // ✅ No Buffer used

    await prisma.product.create({
      data: {
        name,
        model,
        description,
        isPublished: true,
        photo:fileName,
        subCategoryId:BigInt(subCategoryId)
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
  const model = formData.get('model') as string;
  const description = formData.get('description') as string;
  const photo = formData.get('photo') as File | null;
  const subCategoryId = formData.get('subCategoryId') as string;

  if (!id || !name || !model || !subCategoryId || (photo && !(photo instanceof File))) {
    return NextResponse.json({ error: 'Missing required field' }, { status: 400 });
  }

  try {
    const existing = await prisma.product.findUnique({
      where: { id: parseInt(id) },
    });

    if (!existing) {
      return NextResponse.json({ error: 'product not found' }, { status: 404 });
    }

    let fileName: string | undefined;

    // If a new image is uploaded
    if (photo && photo.size < 1.5 * 1024 * 1024) {
      // Remove old image file
      const oldImagePath = path.join(process.cwd(), 'public', 'images', 'product', existing.photo);
      await unlink(oldImagePath).catch(() => {
        console.warn(`Failed to delete old image: ${existing.photo}`);
      });

      const arrayBuffer = await photo.arrayBuffer();
      const uint8Array = new Uint8Array(arrayBuffer);

      fileName = `${Date.now()}-${photo.name}`;
      const filePath = path.join(process.cwd(), 'public', 'images', 'product', fileName);
      await writeFile(filePath, uint8Array);
    }else{
        return NextResponse.json({ error: 'image size should be less then 1.5 MB' }, { status: 500 });
    }

    const updated = await prisma.product.update({
      where: { id: parseInt(id) },
      data: {
        name,
        model,
        description,
        subCategoryId: BigInt(subCategoryId),
        ...(fileName && { photo: fileName }),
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
    const product = await prisma.product.findUnique({
      where: { id: parseInt(id) },
      include:{
       productElements:true,
       document:true
      }
    });

    if (!product) {
      return NextResponse.json({ error: 'product not found' }, { status: 404 });
    }

    if (product.productElements.length > 0 || product.document.length > 0) {
      return NextResponse.json(
        { error: 'Please delete elements and documents before deleting this category.' },
        { status: 400 }
      );
    }
    const imagePath = path.join(process.cwd(), 'public', 'images', 'product', product.photo);

    if (fs.existsSync(imagePath)) {
        try {
            await unlink(imagePath);
        } catch (err) {
            console.warn(`Failed to delete image: ${product.photo}`, err);
        }
        }

    await prisma.product.delete({
      where: { id: parseInt(id) },
    });

    return NextResponse.json({ message: 'Successfully deleted' });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to delete product' }, { status: 500 });
  }
}