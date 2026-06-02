'use server';

import { prisma } from '@/lib/prisma';

export async function getUsers(search = '', page = 1, pageSize = 10) {
  const where = search
    ? { OR: [{ name: { contains: search } }, { email: { contains: search } }] }
    : {};

  const [users, total] = await Promise.all([
    prisma.user.findMany({
      where,
      skip: (page - 1) * pageSize,
      take: pageSize,
    }),
    prisma.user.count({ where }),
  ]);

  return { users, total };
}

export async function getUser(id: string) {
  return prisma.user.findUnique({ where: { id } });
}

export async function createUser(data: {
  name?: string;
  email: string;
  password: string;
}) {
  return prisma.user.create({ data });
}

export async function updateUser(id: string, data: any) {
  return prisma.user.update({ where: { id }, data });
}
