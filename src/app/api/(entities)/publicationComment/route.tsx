import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';

export async function POST(req: Request) {
  const body = await req.json();
  const { name,comment,pid} = body;
  if (!name || !comment) {
    return NextResponse.json({ message: "نام و نظر هردو ضروری می‌باشد" }, { status: 400 });
  }
  const id = BigInt(pid);
  try {
     await prisma.publicationComment.create({
          data: { 
            name,
            comment,
            publicationId:id
          },
        });
        return NextResponse.json({ message: "User registered successfully" }, { status: 201 });
    
  } catch (error) {
     return NextResponse.json({ message: "Internal server error" }, { status: 500 });
  }
  }
