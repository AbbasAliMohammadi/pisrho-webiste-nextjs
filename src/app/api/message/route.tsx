import { NextResponse } from "next/server";
import {prisma} from "@/lib/prisma"; // adjust import if needed

export async function POST(req: Request) {
  try {
    const { name, lastName, email, phone, message } = await req.json();

    if (!email || !name || !lastName || !phone || !message) {
      return NextResponse.json({ message: "لطفا تمام موارد را خانه پوری نمائید" }, { status: 400 });
    }

    await prisma.message.create({
      data: { 
        email,
        name,
        lastName,
        phone,
        message
      },
    });

    return NextResponse.json({ message: "پیام شما موفقانه ارسال گردید" }, { status: 201 });
  } catch (error) {
    // Add this to inspect the error more
    if (error instanceof Error) {
      return NextResponse.json({ message: error.message }, { status: 500 });
    }

    return NextResponse.json({ message: "مشکیل رخ داد لطفا بعدا کوشش نمائید" }, { status: 500 });
  }
}

  export async function DELETE(req: Request) {
    const { id } = await req.json();
    await prisma.message.delete({ where: { id } });
    return NextResponse.json({ message: 'message deleted' },{status:200});
   
  }

