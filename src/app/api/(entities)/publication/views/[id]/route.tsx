import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function GET(
  _req: Request,
  { params }: { params: { id: string } },
) {
  if (!params?.id) {
    return NextResponse.json({ error: 'Missing publication id' }, { status: 400 });
  }

  try {
    const publicationId = BigInt(params.id);
    await prisma.publication.update({
      where: { id: publicationId },
      data: {
        views: {
          increment: 1,
        },
      },
    });

    return NextResponse.json({ message: 'View counted' });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: 'Failed to count view' }, { status: 500 });
  }
}
