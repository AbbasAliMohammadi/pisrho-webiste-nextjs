import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function POST(req: Request) {
  const formData = await req.formData();
  const branchId = formData.get('branchId') as string;
  const email = formData.get('email') as string;
  const phone = formData.get('phone') as string;
  const address = formData.get('address') as string;
  const latitude = formData.get('latitude') as string | null;
  const longitude = formData.get('longitude') as string | null;

  if (!branchId || !email || !phone || !address) {
    return NextResponse.json({ error: 'Missing required address fields' }, { status: 400 });
  }

  try {
    await prisma.address.create({
      data: {
        branchId: BigInt(branchId),
        email,
        phone,
        address,
        latitude: latitude ? Number.parseFloat(latitude) : null,
        longitude: longitude ? Number.parseFloat(longitude) : null,
      },
    });

    return NextResponse.json({ message: 'successfully created' }, { status: 201 });
  } catch (error) {
    console.error('Failed to create address:', error);
    return NextResponse.json({ error: 'Failed to create address' }, { status: 500 });
  }
}

export async function DELETE(req: Request) {
  const { id } = await req.json();

  if (!id) {
    return NextResponse.json({ error: 'Missing id' }, { status: 400 });
  }

  try {
    await prisma.address.delete({
      where: { id: BigInt(id) },
    });
    return NextResponse.json({ message: 'Successfully deleted' }, { status: 200 });
  } catch (error) {
    console.error('Failed to delete address:', error);
    return NextResponse.json({ error: 'Failed to delete address' }, { status: 500 });
  }
}
