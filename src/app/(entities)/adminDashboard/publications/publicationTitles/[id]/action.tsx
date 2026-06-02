"use server";
import prisma from "@/lib/prisma";

export async function getPublicationTitle(id: string) {
  const pId = BigInt(id);
  const data = await prisma.publicationTitle.findUnique({ where: {id:pId}});
  const publicationTitle={
    id:data?.id.toString(),
    title:data?.title,
    description:data?.description,
    photo:data?.photo,
    publicationId:data?.publicationId
  }
  return publicationTitle;
}