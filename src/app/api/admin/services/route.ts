import { prisma } from "@/lib/prisma";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";
import { getServerSession } from "next-auth";
import { NextResponse } from "next/server";
import { z } from "zod";

const serviceSchema = z.object({
  id: z.number().optional(),
  categoryId: z.number(),
  name: z.string().min(1),
  slug: z.string().min(1),
  summary: z.string().optional().nullable(),
  description: z.string().optional().nullable(),
  startingPrice: z.number().optional().nullable(),
  priceUnit: z.string().optional().nullable(),
  order: z.number().optional().nullable(),
  isFeatured: z.boolean().optional().nullable(),
});

async function requireAdmin() {
  const session = await getServerSession(authOptions);
  if (!session || !(session.user as any)?.role) {
    return null;
  }
  return session;
}

export async function GET() {
  const session = await requireAdmin();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const services = await prisma.service.findMany({
    orderBy: { order: "asc" },
    include: { category: true },
  });
  const categories = await prisma.serviceCategory.findMany({
    orderBy: { order: "asc" },
  });
  return NextResponse.json({ services, categories });
}

export async function POST(request: Request) {
  const session = await requireAdmin();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const json = await request.json();
  const parsed = serviceSchema.safeParse(json);
  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.flatten() }, { status: 400 });
  }
  const data = parsed.data;

  if (data.id) {
    const updated = await prisma.service.update({
      where: { id: data.id },
      data: {
        categoryId: data.categoryId,
        name: data.name,
        slug: data.slug,
        summary: data.summary ?? null,
        description: data.description ?? null,
        startingPrice: data.startingPrice ?? null,
        priceUnit: data.priceUnit ?? null,
        order: data.order ?? 0,
        isFeatured: data.isFeatured ?? false,
      },
    });
    return NextResponse.json(updated);
  }

  const created = await prisma.service.create({
    data: {
      categoryId: data.categoryId,
      name: data.name,
      slug: data.slug,
      summary: data.summary ?? null,
      description: data.description ?? null,
      startingPrice: data.startingPrice ?? null,
      priceUnit: data.priceUnit ?? null,
      order: data.order ?? 0,
      isFeatured: data.isFeatured ?? false,
    },
  });
  return NextResponse.json(created, { status: 201 });
}

export async function DELETE(request: Request) {
  const session = await requireAdmin();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { id } = await request.json();
  if (!id) {
    return NextResponse.json({ error: "Missing id" }, { status: 400 });
  }
  await prisma.service.delete({ where: { id } });
  return NextResponse.json({ ok: true });
}

