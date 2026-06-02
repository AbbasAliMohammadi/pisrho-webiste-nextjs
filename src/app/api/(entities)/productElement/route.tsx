import { NextRequest, NextResponse } from 'next/server';
import { unlink, writeFile } from 'fs/promises';
import fs from 'fs';
import path from 'path';
import {prisma} from "@/lib/prisma"; // adjust import if needed

export async function POST(req: Request) { 
   const body = await req.json();
   const { title, productId } = body;

  if (!title) {
    return NextResponse.json({ error: 'Missing title' }, { status: 400 });
  }

  try {
    await prisma.productElement.create({
      data: {
        title,
        productId: BigInt(productId)
      },
    })

    return NextResponse.json({ error: 'successfully created' }, { status: 201 });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to create element' }, { status: 500 });
  }
  
}
export async function PUT(req: Request) {
    const body = await req.json();
    const { id, title } = body;

  if (!id || !title) {
    return NextResponse.json({ error: 'Missing id or title' }, { status: 400 });
  }

  try {
    const existing = await prisma.productElement.findUnique({
      where: { id: parseInt(id) },
      include: {productFeatures: true}
    });

    if (!existing) {
      return NextResponse.json({ error: 'element not found' }, { status: 404 });
    }

    const updated = await prisma.productElement.update({
      where: { id: parseInt(id) },
      data: {
        title
      },
    });

    return NextResponse.json({ error: 'successfully updated' }, { status: 201 });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to update element' }, { status: 500 });
  }
}


export async function DELETE(req: Request) {
  const { id } = await req.json();

  if (!id) {
    return NextResponse.json({ error: 'Missing id' }, { status: 400 });
  }

  try {
    const element = await prisma.productElement.findUnique({
      where: { id: parseInt(id) },
      include:{
       productFeatures:true
      }
    });

    if (!element) {
      return NextResponse.json({ error: 'element not found' }, { status: 404 });
    }

    if (element.productFeatures.length > 0) {
      return NextResponse.json(
        { error: 'Please delete features before deleting this element.' },
        { status: 400 }
      );
    }
    await prisma.productElement.delete({
      where: { id: parseInt(id) },
    });

    return NextResponse.json({ message: 'Successfully deleted' });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to delete element' }, { status: 500 });
  }
}