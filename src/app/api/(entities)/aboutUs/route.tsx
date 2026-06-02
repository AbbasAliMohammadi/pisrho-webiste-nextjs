import { NextResponse } from 'next/server';
import { unlink, writeFile } from 'node:fs/promises';
import fs from 'node:fs';
import path from 'node:path';
import { prisma } from '@/lib/prisma';

async function saveFile(file: File) {
  const arrayBuffer = await file.arrayBuffer();
  const uint8Array = new Uint8Array(arrayBuffer);
  const fileName = `${Date.now()}-${file.name}`;
  const filePath = path.join(process.cwd(), 'public', 'images', 'aboutUs', fileName);
  await writeFile(filePath, uint8Array);
  return fileName;
}

async function deleteFile(fileName: string | null) {
  if (!fileName) return;
  const filePath = path.join(process.cwd(), 'public', 'images', 'aboutUs', fileName);
  if (fs.existsSync(filePath)) {
    try {
      await unlink(filePath);
    } catch (error) {
      console.warn(`Failed to delete image: ${fileName}`, error);
    }
  }
}

export async function POST(req: Request) {
  const formData = await req.formData();
  const title = formData.get('title') as string;
  const description = formData.get('description') as string;
  const file = formData.get('photo') as File | null;

  if (!title || !description) {
    return NextResponse.json({ error: 'Missing title or description' }, { status: 400 });
  }

  let fileName: string | null = null;
  if (file && file instanceof File) {
    if (file.size > 1.5 * 1024 * 1024) {
      return NextResponse.json({ error: 'Image size should be less than 1.5 MB' }, { status: 400 });
    }

    const arrayBuffer = await file.arrayBuffer();
    const uint8Array = new Uint8Array(arrayBuffer);
    fileName = `${Date.now()}-${file.name}`;
    const filePath = path.join(process.cwd(), 'public', 'images', 'aboutUs', fileName);
    await writeFile(filePath, uint8Array);
  }

  try {
    await prisma.aboutUs.create({
      data: {
        title,
        description,
        file: fileName,
        isPublished: true,
      },
    });

    return NextResponse.json({ message: 'successfully created' }, { status: 201 });
  } catch (error) {
    console.error('Failed to create About Us item:', error);
    return NextResponse.json({ error: 'Failed to create About Us item' }, { status: 500 });
  }
}

export async function PUT(req: Request) {
  const formData = await req.formData();
  const id = formData.get('id') as string;
  const title = formData.get('title') as string;
  const description = formData.get('description') as string;
  const file = formData.get('photo') as File | null;

  if (!id || !title || !description) {
    return NextResponse.json({ error: 'Missing id, title, or description' }, { status: 400 });
  }

  try {
    const existing = await prisma.aboutUs.findUnique({
      where: { id: BigInt(id) },
    });

    if (!existing) {
      return NextResponse.json({ error: 'About Us item not found' }, { status: 404 });
    }

    let fileName: string | undefined;

    if (file && file instanceof File && file.size > 0) {
      if (file.size > 1.5 * 1024 * 1024) {
        return NextResponse.json({ error: 'Image size should be less than 1.5 MB' }, { status: 400 });
      }

      await deleteFile(existing.file);
      fileName = await saveFile(file);
    }

    await prisma.aboutUs.update({
      where: { id: BigInt(id) },
      data: {
        title,
        description,
        ...(fileName && { file: fileName }),
      },
    });

    return NextResponse.json({ message: 'successfully updated' }, { status: 200 });
  } catch (error) {
    console.error('Failed to update About Us item:', error);
    return NextResponse.json({ error: 'Failed to update About Us item' }, { status: 500 });
  }
}

export async function DELETE(req: Request) {
  const { id } = await req.json();

  if (!id) {
    return NextResponse.json({ error: 'Missing id' }, { status: 400 });
  }

  try {
    const item = await prisma.aboutUs.findUnique({
      where: { id: BigInt(id) },
    });

    if (!item) {
      return NextResponse.json({ error: 'About Us item not found' }, { status: 404 });
    }

    if (item.file) {
      const imagePath = path.join(process.cwd(), 'public', 'images', 'aboutUs', item.file);
      if (fs.existsSync(imagePath)) {
        try {
          await unlink(imagePath);
        } catch (err) {
          console.warn(`Failed to delete image: ${item.file}`, err);
        }
      }
    }

    await prisma.aboutUs.delete({
      where: { id: BigInt(id) },
    });

    return NextResponse.json({ message: 'Successfully deleted' }, { status: 200 });
  } catch (error) {
    console.error('Failed to delete About Us item:', error);
    return NextResponse.json({ error: 'Failed to delete About Us item' }, { status: 500 });
  }
}
