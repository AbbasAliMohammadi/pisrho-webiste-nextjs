import { NextRequest, NextResponse } from 'next/server';
import { unlink, writeFile } from 'fs/promises';
import fs from 'fs';
import path from 'path';
import {prisma} from "@/lib/prisma"; // adjust import if needed

export async function POST(req: Request) { 
   const body = await req.json();
   const { featureName, value, productElementId } = body;

  if (!featureName || !value) {
    return NextResponse.json({ error: 'Missing featureName or value' }, { status: 400 });
  }

  try {
    await prisma.productFeatures.create({
      data: {
        featureName,
        value,
        productElementId: BigInt(productElementId)
      },
    })

    return NextResponse.json({ error: 'successfully created' }, { status: 201 });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to create feature' }, { status: 500 });
  }
  
}


export async function DELETE(req: Request) {
  const { id } = await req.json();

  if (!id) {
    return NextResponse.json({ error: 'Missing id' }, { status: 400 });
  }

  try {
    const feature = await prisma.productFeatures.findUnique({
      where: { id: parseInt(id) }
    });

    if (!feature) {
      return NextResponse.json({ error: 'feature not found' }, { status: 404 });
    }

    await prisma.productFeatures.delete({
      where: { id: parseInt(id) },
    });

    return NextResponse.json({ message: 'Successfully deleted' });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to delete element' }, { status: 500 });
  }
}