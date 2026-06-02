import {NextResponse } from 'next/server';
import { unlink, writeFile } from 'fs/promises';
import fs from 'fs';
import path from 'path';
import {prisma} from "@/lib/prisma"; // adjust import if needed

export async function POST(req: Request) { 
  const formData = await req.formData();
  const title = formData.get('title') as string;
  const description = formData.get('description') as string;
  const photo = formData.get('photo') as File;
  const publicationCategoryId = formData.get('publicationCategoryId') as string;

   if (!title || !description || !publicationCategoryId || (photo && !(photo instanceof File))) {
    return NextResponse.json({ error: 'Missing required field' }, { status: 400 });
  }
  if(photo && photo.size > 1.5 * 1024 *1024){
     return NextResponse.json({ error: 'image size should be less then 1.5 MB' }, { status: 500 });
  }

  try {
    const arrayBuffer = await photo.arrayBuffer();
    const uint8Array = new Uint8Array(arrayBuffer); // ✅ Use Uint8Array

    const fileName = `${Date.now()}-${photo.name}`;
    const filePath = path.join(process.cwd(), 'public', 'images','publication', fileName);

    await writeFile(filePath, uint8Array); // ✅ No Buffer used

    await prisma.publication.create({
      data: {
        title,
        description,
        photo:fileName,
        views:0,
        publicationCategoryId:BigInt(publicationCategoryId)
      },
    });

    return NextResponse.json({ error: 'successfully created' }, { status: 201 });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to create publication' }, { status: 500 });
  }
  
}
export async function PUT(req: Request) {
  const formData = await req.formData();
  const id = formData.get('id') as string;
  const title = formData.get('title') as string;
  const description = formData.get('description') as string;
  const photo = formData.get('photo') as File | null;
  const publicationCategoryId = formData.get('publicationCategoryId') as string;

  if (!id || !title || !description || (photo && !(photo instanceof File))) {
    return NextResponse.json({ error: 'Missing required field' }, { status: 400 });
  }

  try {
    const existing = await prisma.publication.findUnique({
      where: { id: parseInt(id) },
    });

    if (!existing) {
      return NextResponse.json({ error: 'publication not found' }, { status: 404 });
    }

    let fileName: string | undefined;

    // If a new image is uploaded
    if (photo && photo.size < 1.5 * 1024 * 1024) {
      // Remove old image file
     if(existing.photo){
         const oldImagePath = path.join(process.cwd(), 'public', 'images', 'publication', existing.photo);
      await unlink(oldImagePath).catch(() => {
        console.warn(`Failed to delete old image: ${existing.photo}`);
      });

     }
      const arrayBuffer = await photo.arrayBuffer();
      const uint8Array = new Uint8Array(arrayBuffer);

      fileName = `${Date.now()}-${photo.name}`;
      const filePath = path.join(process.cwd(), 'public', 'images', 'publication', fileName);
      await writeFile(filePath, uint8Array);
    }else{
        return NextResponse.json({ error: 'image size should be less then 1.5 MB' }, { status: 500 });
    }

    await prisma.publication.update({
      where: { id: parseInt(id) },
      data: {
        title,
        description,
        publicationCategoryId:BigInt(publicationCategoryId),
        ...(fileName && { photo: fileName }),
      },
    });

    return NextResponse.json({ error: 'successfully updated' }, { status: 201 });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to update publication' }, { status: 500 });
  }
}


export async function DELETE(req: Request) {
  const { id } = await req.json();

  if (!id) {
    return NextResponse.json({ error: 'Missing id' }, { status: 400 });
  }


  try {
    const p = await prisma.publication.findUnique({
      where: { id: parseInt(id) },
      include:{
       publicationTitles:true,
       publicationComments:true
      }
    });

    if (!p) {
      return NextResponse.json({ error: 'publication not found' }, { status: 404 });
    }

    if (p.publicationTitles.length > 0 || p.publicationComments.length > 0) {
      return NextResponse.json(
        { error: 'Please delete titles and comments before deleting this publication.' },
        { status: 400 }
      );
    }
    if(p.photo){
        const imagePath = path.join(process.cwd(), 'public', 'images', 'publication', p.photo);

    if (fs.existsSync(imagePath)) {
        try {
            await unlink(imagePath);
        } catch (err) {
            console.warn(`Failed to delete image: ${p.photo}`, err);
        }
        }
    }

    await prisma.publication.delete({
      where: { id: parseInt(id) },
    });

    return NextResponse.json({ message: 'Successfully deleted' });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to delete publication' }, { status: 500 });
  }
}