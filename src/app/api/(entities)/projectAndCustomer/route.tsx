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

  if (!title || !photo || !description) {
    return NextResponse.json({ error: 'Missing name, photo or description' }, { status: 400 });
  }
  if(photo && photo.size > 1.5 * 1024 *1024){
     return NextResponse.json({ error: 'image size should be less then 1.5 MB' }, { status: 500 });
  }

  try {
    const arrayBuffer = await photo.arrayBuffer();
    const uint8Array = new Uint8Array(arrayBuffer); // ✅ Use Uint8Array

    const fileName = `${Date.now()}-${photo.name}`;
    const filePath = path.join(process.cwd(), 'public', 'images','projectAndCustomer', fileName);

    await writeFile(filePath, uint8Array); // ✅ No Buffer used

    await prisma.projectAndCustomer.create({
      data: {
        title,
        photo:fileName,
        description
      },
    });

    return NextResponse.json({ error: 'successfully created' }, { status: 201 });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to create Project And Customer' }, { status: 500 });
  }
  
}
export async function PUT(req: Request) {
  const formData = await req.formData();
  const id = formData.get('id') as string;
  const title = formData.get('title') as string;
  const description = formData.get('description') as string;
  const file = formData.get('photo') as File;

  if (!id || !title || !description) {
    return NextResponse.json({ error: 'Missing id,title or description' }, { status: 400 });
  }

  try {
    const existing = await prisma.projectAndCustomer.findUnique({
      where: { id: parseInt(id) },
    });

    if (!existing) {
      return NextResponse.json({ error: 'project and customer not found' }, { status: 404 });
    }

    let fileName: string | undefined;

    // If a new image is uploaded
    if (file && file.size < 1.5 * 1024 * 1024) {
      // Remove old image file
      if(existing.photo){
        const oldImagePath = path.join(process.cwd(), 'public', 'images', 'projectAndCustomer', existing.photo);
        await unlink(oldImagePath).catch(() => {
            console.warn(`Failed to delete old image: ${existing.photo}`);
        });
      }

      const arrayBuffer = await file.arrayBuffer();
      const uint8Array = new Uint8Array(arrayBuffer);

      fileName = `${Date.now()}-${file.name}`;
      const filePath = path.join(process.cwd(), 'public', 'images', 'projectAndCustomer', fileName);
      await writeFile(filePath, uint8Array);
    }else{
        return NextResponse.json({ error: 'image size should be less then 1.5 MB' }, { status: 500 });
    }

    const updated = await prisma.projectAndCustomer.update({
      where: { id: parseInt(id) },
      data: {
        title,
        description,
        ...(fileName && { photo: fileName }),
      },
    });

    return NextResponse.json({ error: 'successfully updated' }, { status: 201 });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to update project and Customer' }, { status: 500 });
  }
}


export async function DELETE(req: Request) {
  const { id } = await req.json();

  if (!id) {
    return NextResponse.json({ error: 'Missing id' }, { status: 400 });
  }

  try {
    const project = await prisma.projectAndCustomer.findUnique({
      where: { id: parseInt(id) }
    });

    if (!project) {
      return NextResponse.json({ error: 'Category not found' }, { status: 404 });
    }

   if(project.photo){
    const imagePath = path.join(process.cwd(), 'public', 'images', 'projectAndCustomer', project.photo);
      if (fs.existsSync(imagePath)) {
                try {
                    await unlink(imagePath);
                } catch (err) {
                    console.warn(`Failed to delete image: ${project.photo}`, err);
                }
                }
    }

    await prisma.projectAndCustomer.delete({
      where: { id: parseInt(id) },
    });

    return NextResponse.json({ message: 'Successfully deleted' });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to delete project and customer' }, { status: 500 });
  }
}