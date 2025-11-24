import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

// GET /api/wisata/:id 
export async function GET(
  req: Request,
  { params }: { params: { id: string } }
) {
  const id = Number(params.id);
  const item = await prisma.wisata.findUnique({ where: { id } });

  if (!item) return NextResponse.json({ error: "Not found" }, { status: 404 });

  return NextResponse.json(item);
}

// PUT /api/wisata/:id -
export async function PUT(
  req: Request,
  { params }: { params: { id: string } }
) {
  const id = Number(params.id);
  const body = await req.json();
  const { title, description, imageUrl, location } = body;

  try {
    const updated = await prisma.wisata.update({
      where: { id },
      data: { title, description, imageUrl, location },
    });

    return NextResponse.json(updated);
  } catch (err) {
    return NextResponse.json({ error: "Update failed" }, { status: 400 });
  }
}

// DELETE /api/wisata/:id
export async function DELETE(
  req: Request,
  { params }: { params: { id: string } }
) {
  const id = Number(params.id);

  try {
    await prisma.wisata.delete({ where: { id } });
    return NextResponse.json({ message: "Deleted" });
  } catch (err) {
    return NextResponse.json({ error: "Delete failed" }, { status: 400 });
  }
}


