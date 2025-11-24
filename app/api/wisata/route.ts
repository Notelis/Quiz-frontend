import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

// GET /api/wisata 
export async function GET() {
  const items = await prisma.wisata.findMany({
    orderBy: { createdAt: "desc" },
  });
  return NextResponse.json(items);
}

// POST /api/wisata
export async function POST(req: Request) {
  const body = await req.json();
  const { title, description, imageUrl, location } = body;

  if (!title || !description || !imageUrl || !location) {
    return NextResponse.json(
      { error: "Semua field wajib diisi." },
      { status: 400 }
    );
  }

  const newItem = await prisma.wisata.create({
    data: { title, description, imageUrl, location },
  });

  return NextResponse.json(newItem, { status: 201 });
}
