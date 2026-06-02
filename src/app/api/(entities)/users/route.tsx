  import { prisma } from '@/lib/prisma';
  import { NextResponse } from 'next/server';

  export async function GET() {
    const users = await prisma.user.findMany();
    return NextResponse.json(users);
  }

  export async function POST(req: Request) {
    const { name, email, password } = await req.json();
    const user = await prisma.user.create({
      data: { name, email, password },
    });
    return NextResponse.json(user);
  }

  export async function PUT(req: Request) {
    const { id, name, email, password } = await req.json();
    const user = await prisma.user.update({
      where: { id },
      data: { name, email, password },
    });
    return NextResponse.json(user);
  }

  export async function DELETE(req: Request) {
    const { id } = await req.json();
    const existance = await prisma.user.findMany();
    if(existance.length <= 1){
        return NextResponse.json({ message: 'you can not delete this user' },{status: 500});
    }else{
        await prisma.user.delete({ where: { id } });
        return NextResponse.json({ message: 'User deleted' },{status:200});
    }
   
  }
