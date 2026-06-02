import { PrismaClient } from "@prisma/client";
import { hash } from "bcrypt";

const prisma = new PrismaClient();

export async function PUT(req: Request) {
  const { email, password } = await req.json();
  const hashed = await hash(password, 10);

  await prisma.user.update({
    where: { email },
    data: { password: hashed }
  });

  return new Response("Password changed", { status: 200 });
}
