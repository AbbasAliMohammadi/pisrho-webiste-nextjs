import { NextRequest, NextResponse } from 'next/server';
import { unlink, writeFile } from 'fs/promises';
import fs from 'fs';
import path from 'path';
import {prisma} from "@/lib/prisma"; // adjust import if needed

export async function POST(req: Request) { 
  const formData = await req.formData();
  const title = formData.get('title') as string;
  const description = formData.get('description') as string;
  const photo = formData.get('photo') as File;

   if (!title || !description || (photo && !(photo instanceof File))) {
    return NextResponse.json({ error: 'Missing required field' }, { status: 400 });
  }
  if(photo && photo.size > 1.5 * 1024 *1024){
     return NextResponse.json({ error: 'image size should be less then 1.5 MB' }, { status: 500 });
  }

  try {
    const arrayBuffer = await photo.arrayBuffer();
    const uint8Array = new Uint8Array(arrayBuffer); // ✅ Use Uint8Array

    const fileName = `${Date.now()}-${photo.name}`;
    const filePath = path.join(process.cwd(), 'public', 'images','afterSaleService', fileName);

    await writeFile(filePath, uint8Array); // ✅ No Buffer used

    await prisma.afterSalesService.create({
      data: {
        title,
        description,
        photo:fileName,
        isPublished:true
      },
    });

    return NextResponse.json({ error: 'successfully created' }, { status: 201 });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to create after sale service' }, { status: 500 });
  }
  
}
export async function PUT(req: Request) {
  const formData = await req.formData();
  const id = formData.get('id') as string;
  const title = formData.get('title') as string;
  const description = formData.get('description') as string;
  const photo = formData.get('photo') as File | null;

  if (!id || !title || !description || (photo && !(photo instanceof File))) {
    return NextResponse.json({ error: 'Missing required field' }, { status: 400 });
  }

  try {
    const existing = await prisma.afterSalesService.findUnique({
      where: { id: parseInt(id) },
    });

    if (!existing) {
      return NextResponse.json({ error: 'after sale service not found' }, { status: 404 });
    }

    let fileName: string | undefined;

    // If a new image is uploaded
    if (photo && photo.size < 1.5 * 1024 * 1024) {
      // Remove old image file
      if(existing.photo){
         const oldImagePath = path.join(process.cwd(), 'public', 'images', 'afterSaleService', existing.photo);
        if (fs.existsSync(oldImagePath)) {
          try {
              await unlink(oldImagePath);
          } catch (err) {
              console.warn(`Failed to delete image: ${existing.photo}`, err);
          }
        }
      }

      const arrayBuffer = await photo.arrayBuffer();
      const uint8Array = new Uint8Array(arrayBuffer);
      fileName = `${Date.now()}-${photo.name}`;
      const filePath = path.join(process.cwd(), 'public', 'images', 'afterSaleService', fileName);
      await writeFile(filePath, uint8Array);
    }else{
        return NextResponse.json({ error: 'image size should be less then 1.5 MB' }, { status: 500 });
    }

    await prisma.afterSalesService.update({
      where: { id: parseInt(id) },
      data: {
        title,
        description,
        ...(fileName && { photo: fileName }),
      },
    });

    return NextResponse.json({ error: 'successfully updated' }, { status: 201 });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to update after sale service' }, { status: 500 });
  }
}


export async function DELETE(req: Request) {
  const { id } = await req.json();

  if (!id) {
    return NextResponse.json({ error: 'Missing id' }, { status: 400 });
  }
  try {
    const product = await prisma.afterSalesService.findUnique({
      where: { id: parseInt(id) }
    });

    if (!product) {
      return NextResponse.json({ error: 'product not found' }, { status: 404 });
    }

    if(product.photo){
       const imagePath = path.join(process.cwd(), 'public', 'images', 'afterSaleService', product.photo);

      if (fs.existsSync(imagePath)) {
          try {
              await unlink(imagePath);
          } catch (err) {
              console.warn(`Failed to delete image: ${product.photo}`, err);
          }
          }

    }
    await prisma.afterSalesService.delete({
      where: { id: parseInt(id) },
    });

    return NextResponse.json({ message: 'Successfully deleted' });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to delete after sale service' }, { status: 500 });
  }
}