import prisma from '@/lib/prisma';
import { NextResponse } from 'next/server';

export async function GET() {
  try {
    const categories = await prisma.publicationCategory.findMany({
      include: { _count: { select: { publication: true } } },
      orderBy: { createdDate: 'desc' },
    });

    const safeCategories = categories.map((category) => ({
      ...category,
      id: category.id.toString(),
    }));

    return NextResponse.json(safeCategories);
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: 'Failed to fetch categories' }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { name } = body;

    if (!name) {
      return NextResponse.json({ error: 'Name is required' }, { status: 400 });
    }

    const category = await prisma.publicationCategory.create({
      data: { name },
    });

    return NextResponse.json({ id: category.id.toString(), name: category.name });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: 'Failed to create category' }, { status: 500 });
  }
}

export async function PUT(req: Request) {
  try {
    const body = await req.json();
    const { id, name } = body;

    if (!id || !name) {
      return NextResponse.json({ error: 'Id and name are required' }, { status: 400 });
    }

    const categoryId = BigInt(id);
    const category = await prisma.publicationCategory.update({
      where: { id: categoryId },
      data: { name },
    });

    return NextResponse.json({ id: category.id.toString(), name: category.name });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: 'Failed to update category' }, { status: 500 });
  }
}

export async function DELETE(req: Request) {
  try {
    const body = await req.json();
    const { id } = body;

    if (!id) {
      return NextResponse.json({ error: 'Id is required' }, { status: 400 });
    }

    const categoryId = BigInt(id);
    const publication = await prisma.publication.findFirst({
      where: { publicationCategoryId: categoryId },
    });

    if (publication) {
      return NextResponse.json(
        { error: 'ابتدا لطفاً تمام انتشارات این دسته‌بندی را حذف کنید' },
        { status: 400 },
      );
    }

    await prisma.publicationCategory.delete({
      where: { id: categoryId },
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: 'Failed to delete category' }, { status: 500 });
  }
}

