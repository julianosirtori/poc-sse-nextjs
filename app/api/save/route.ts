import prisma from "@/lib/prisma.server";
import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
    const body = await request.json();

    await prisma.status.create({
        data: {
            message: body.message
        }
    })

    return NextResponse.json({ status: 'saved' });

}