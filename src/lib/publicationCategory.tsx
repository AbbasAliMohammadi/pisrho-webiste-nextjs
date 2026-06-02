import prisma from '@/lib/prisma';

export async function getPublicationCategory() {
  return await prisma.publicationCategory.findMany();
}