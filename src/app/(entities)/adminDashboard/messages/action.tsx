'use server';

import { prisma } from '@/lib/prisma';

export async function getMessages(search = '', page = 1, pageSize:number) {
  const where = search
    ? { OR: [{ name: { contains: search } }, { email: { contains: search } }] }
    : {};

  const [messages, total] = await Promise.all([
    prisma.message.findMany({
      where,
      skip: (page - 1) * pageSize,
      take: pageSize,
    }),
    prisma.message.count({ where }),
  ]);

  return { messages, total };
}

export async function getMessage(id: string) {
  return prisma.message.findUnique({ where: { id:BigInt(id) } });
}


