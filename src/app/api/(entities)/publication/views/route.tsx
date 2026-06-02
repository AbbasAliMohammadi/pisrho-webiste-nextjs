import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function POST(req: Request) {
  try {
    const { id } = await req.json();

    if (!id) {
      return NextResponse.json({ error: 'Missing publication id' }, { status: 400 });
    }

    const publicationId = BigInt(id.toString());

    const publication = await prisma.publication.findUnique({
      where: { id: publicationId },
      select: { id: true, views: true },
    });

    if (!publication) {
      return NextResponse.json({ error: 'Publication not found' }, { status: 404 });
    }

    const currentViews = publication.views as unknown;
    const resetToOne =
      currentViews === null ||
      currentViews === undefined ||
      currentViews === '' ||
      currentViews === 0 ||
      currentViews === BigInt(0) ||
      currentViews === '0';

    await prisma.publication.update({
      where: { id: publicationId },
      data: resetToOne
        ? { views: BigInt(1) }
        : { views: { increment: 1 } },
    });
    

    return NextResponse.json({ message: 'View counted' });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: 'Failed to count view' }, { status: 500 });
  }
}
