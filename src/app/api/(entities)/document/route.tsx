import { NextRequest, NextResponse } from 'next/server';
import { unlink, writeFile } from 'fs/promises';
import fs from 'fs';
import path from 'path';
import {prisma} from "@/lib/prisma"; // adjust import if needed

export async function POST(req: Request) { 
  const formData = await req.formData();
  const title = formData.get('title') as string;
  const file = formData.get('file') as File;
  const productId = formData.get('productId') as string;

  if (!title || !file) {
    return NextResponse.json({ error: 'Missing name or image' }, { status: 400 });
  }
  if(file && file.size > 2 * 1024 *1024){
     return NextResponse.json({ error: 'image size should be less then 2 MB' }, { status: 500 });
  }

  try {
    const arrayBuffer = await file.arrayBuffer();
    const uint8Array = new Uint8Array(arrayBuffer); // ✅ Use Uint8Array

    const fileName = `${Date.now()}-${file.name}`;
    const filePath = path.join(process.cwd(), 'public', 'images','document', fileName);

    await writeFile(filePath, uint8Array); // ✅ No Buffer used

    await prisma.document.create({
      data: {
        title,
        file:fileName,
        productId:BigInt(productId)

      },
    });

    return NextResponse.json({ error: 'successfully created' }, { status: 201 });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to create document' }, { status: 500 });
  }
  
}

export async function DELETE(req: Request) {
  const { id } = await req.json();

  if (!id) {
    return NextResponse.json({ error: 'Missing id' }, { status: 400 });
  }

  try {
    const doc = await prisma.document.findUnique({
      where: { id: parseInt(id) }
    });

    if (!doc) {
      return NextResponse.json({ error: 'document not found' }, { status: 404 });
    }

    const imagePath = path.join(process.cwd(), 'public', 'images', 'document', doc.file);
    
    if (fs.existsSync(imagePath)) {
            try {
                await unlink(imagePath);
            } catch (err) {
                console.warn(`Failed to delete image: ${doc.file}`, err);
            }
            }

    await prisma.document.delete({
      where: { id: parseInt(id) },
    });

    return NextResponse.json({ message: 'Successfully deleted' });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to delete document' }, { status: 500 });
  }
}