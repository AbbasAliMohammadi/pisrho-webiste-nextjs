import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

type Crumb = {
  href: string;
  label: string;
};

async function getProductSubCategoryCrumbs(id: string) {
  const subCategory = await prisma.productSubCategory.findUnique({
    where: { id: BigInt(id) },
    include: { category: true },
  });

  if (!subCategory) {
    return NextResponse.json({ error: 'Subcategory not found' }, { status: 404 });
  }

  return NextResponse.json({
    crumbs: [
      { href: '/productCategory', label: 'دسته‌بندی محصول' },
      { href: `/productCategory/${subCategory.category.id}`, label: subCategory.category.name },
      { href: `/productSubCategory/${subCategory.id}`, label: subCategory.name },
    ],
  });
}

async function getProductCrumbs(id: string) {
  const product = await prisma.product.findUnique({
    where: { id: BigInt(id) },
    include: {
      subCategory: {
        include: { category: true },
      },
    },
  });

  if (!product) {
    return NextResponse.json({ error: 'Product not found' }, { status: 404 });
  }

  const category = product.subCategory.category;
  const subCategory = product.subCategory;

  return NextResponse.json({
    crumbs: [
      { href: '/productCategory', label: 'دسته‌بندی محصول' },
      { href: `/productCategory/${category.id}`, label: category.name },
      { href: `/productSubCategory/${subCategory.id}`, label: subCategory.name },
      { href: `/product/${product.id}`, label: product.name },
    ],
  });
}

async function getPublicationCategoryCrumbs(id: string) {
  const category = await prisma.publicationCategory.findUnique({
    where: { id: BigInt(id) },
  });

  if (!category) {
    return NextResponse.json({ error: 'Publication category not found' }, { status: 404 });
  }

  return NextResponse.json({
    crumbs: [
      { href: `/publications/${category.id}`, label: category.name },
    ],
  });
}

async function getPublicationDetailsCrumbs(id: string) {
  const publication = await prisma.publication.findUnique({
    where: { id: BigInt(id) },
    include: { publicationCategory: true },
  });

  if (!publication) {
    return NextResponse.json({ error: 'Publication not found' }, { status: 404 });
  }

  const category = publication.publicationCategory;

  return NextResponse.json({
    crumbs: [
      { href: `/publications/${category.id}`, label: category.name },
      { href: `/publicationDetails/${publication.id}`, label: publication.title || 'جزئیات' },
    ],
  });
}

async function getAdminPublicationCategoryCrumbs(id: string) {
  const category = await prisma.publicationCategory.findUnique({
    where: { id: BigInt(id) },
  });

  if (!category) {
    return NextResponse.json({ error: 'Publication category not found' }, { status: 404 });
  }

  return NextResponse.json({
    crumbs: [
      { href: '/adminDashboard', label: 'داشبورد مدیریت' },
      { href: '/adminDashboard/publications', label: 'انتشارات' },
      { href: `/adminDashboard/publications/category/${category.id}`, label: category.name },
    ],
  });
}

async function getAdminPublicationCrumbs(id: string) {
  const publication = await prisma.publication.findUnique({
    where: { id: BigInt(id) },
    include: { publicationCategory: true },
  });

  if (!publication) {
    return NextResponse.json({ error: 'Publication not found' }, { status: 404 });
  }

  return NextResponse.json({
    crumbs: [
      { href: '/adminDashboard', label: 'داشبورد مدیریت' },
      { href: '/adminDashboard/publications', label: 'انتشارات' },
      {
        href: `/adminDashboard/publications/category/${publication.publicationCategory.id}`,
        label: publication.publicationCategory.name,
      },
      { href: `/adminDashboard/publications/${publication.id}`, label: publication.title || 'جزئیات' },
    ],
  });
}

async function getAdminPublicationTitleCrumbs(id: string) {
  const title = await prisma.publicationTitle.findUnique({
    where: { id: BigInt(id) },
    include: {
      publication: {
        include: { publicationCategory: true },
      },
    },
  });

  if (!title) {
    return NextResponse.json({ error: 'Publication title not found' }, { status: 404 });
  }

  return NextResponse.json({
    crumbs: [
      { href: '/adminDashboard', label: 'داشبورد مدیریت' },
      { href: '/adminDashboard/publications', label: 'انتشارات' },
      {
        href: `/adminDashboard/publications/category/${title.publication.publicationCategory.id}`,
        label: title.publication.publicationCategory.name,
      },
      {
        href: `/adminDashboard/publications/${title.publication.id}`,
        label: title.publication.title || 'جزئیات',
      },
      { href: `/adminDashboard/publications/publicationTitles/${title.id}`, label: title.title || 'عنوان' },
    ],
  });
}

async function getAdminNewPublicationTitleCrumbs(id: string) {
  const publication = await prisma.publication.findUnique({
    where: { id: BigInt(id) },
    include: { publicationCategory: true },
  });

  if (!publication) {
    return NextResponse.json({ error: 'Publication not found' }, { status: 404 });
  }

  return NextResponse.json({
    crumbs: [
      { href: '/adminDashboard', label: 'داشبورد مدیریت' },
      { href: '/adminDashboard/publications', label: 'انتشارات' },
      {
        href: `/adminDashboard/publications/category/${publication.publicationCategory.id}`,
        label: publication.publicationCategory.name,
      },
      {
        href: `/adminDashboard/publications/${publication.id}`,
        label: publication.title || 'جزئیات',
      },
      { href: `/adminDashboard/publications/new/publicationTitle/${publication.id}`, label: 'عنوان جدید' },
    ],
  });
}

export async function GET(req: Request) {
  const url = new URL(req.url);
  const type = url.searchParams.get('type');
  const id = url.searchParams.get('id');

  if (!type || !id) {
    return NextResponse.json({ error: 'Missing type or id' }, { status: 400 });
  }

  const handlers: Record<string, (id: string) => Promise<ReturnType<typeof NextResponse.json>>> = {
    productSubCategory: getProductSubCategoryCrumbs,
    product: getProductCrumbs,
    publicationCategory: getPublicationCategoryCrumbs,
    publicationDetails: getPublicationDetailsCrumbs,
    adminPublicationCategory: getAdminPublicationCategoryCrumbs,
    adminPublication: getAdminPublicationCrumbs,
    adminPublicationTitle: getAdminPublicationTitleCrumbs,
    adminNewPublicationTitle: getAdminNewPublicationTitleCrumbs,
  };

  const handler = handlers[type];
  if (!handler) {
    return NextResponse.json({ error: 'Unsupported breadcrumb type' }, { status: 400 });
  }

  try {
    return await handler(id);
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: 'Failed to generate breadcrumb' }, { status: 500 });
  }
}
