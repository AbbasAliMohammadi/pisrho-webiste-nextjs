import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function POST(req: Request) {
  const formData = await req.formData();
  const name = formData.get('name') as string;

  if (!name) {
    return NextResponse.json({ error: 'Missing branch name' }, { status: 400 });
  }

  try {
    await prisma.companyBranch.create({
      data: { name },
    });
    return NextResponse.json({ message: 'successfully created' }, { status: 201 });
  } catch (error) {
    console.error('Failed to create company branch:', error);
    return NextResponse.json({ error: 'Failed to create company branch' }, { status: 500 });
  }
}

export async function PUT(req: Request) {
  const formData = await req.formData();
  const id = formData.get('id') as string;
  const name = formData.get('name') as string;

  if (!id || !name) {
    return NextResponse.json({ error: 'Missing id or name' }, { status: 400 });
  }

  try {
    await prisma.companyBranch.update({
      where: { id: BigInt(id) },
      data: { name },
    });
    return NextResponse.json({ message: 'successfully updated' }, { status: 200 });
  } catch (error) {
    console.error('Failed to update company branch:', error);
    return NextResponse.json({ error: 'Failed to update company branch' }, { status: 500 });
  }
}

export async function DELETE(req: Request) {
  const { id } = await req.json();

  if (!id) {
    return NextResponse.json({ error: 'Missing id' }, { status: 400 });
  }

  try {
    await prisma.companyBranch.delete({
      where: { id: BigInt(id) },
    });
    return NextResponse.json({ message: 'Successfully deleted' }, { status: 200 });
  } catch (error) {
    console.error('Failed to delete company branch:', error);
    return NextResponse.json({ error: 'Failed to delete company branch' }, { status: 500 });
  }
}
