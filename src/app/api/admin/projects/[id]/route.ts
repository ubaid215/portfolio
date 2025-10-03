// app/api/admin/projects/[id]/route.ts

import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { authMiddleware } from '@/lib/middleware';

export async function GET(
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  const auth = await authMiddleware(req);
  if (auth instanceof NextResponse) return auth;

  try {
    const project = await prisma.project.findUnique({
      where: { id: params.id },
      include: {
        caseStudy: true,
        media: true,
      },
    });

    if (!project) {
      return NextResponse.json(
        { error: 'Project not found' },
        { status: 404 }
      );
    }

    return NextResponse.json(project);
  } catch (error) {
    console.error('Error fetching project:', error);
    return NextResponse.json(
      { error: 'Failed to fetch project' },
      { status: 500 }
    );
  }
}

export async function PUT(
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  const auth = await authMiddleware(req);
  if (auth instanceof NextResponse) return auth;

  try {
    const data = await req.json();
    const { caseStudy, media, ...projectData } = data;

    const project = await prisma.project.update({
      where: { id: params.id },
      data: {
        ...projectData,
        caseStudy: caseStudy
          ? {
              upsert: {
                create: caseStudy,
                update: caseStudy,
              },
            }
          : undefined,
      },
      include: {
        caseStudy: true,
        media: true,
      },
    });

    return NextResponse.json(project);
  } catch (error) {
    console.error('Error updating project:', error);
    return NextResponse.json(
      { error: 'Failed to update project' },
      { status: 500 }
    );
  }
}

export async function DELETE(
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  const auth = await authMiddleware(req);
  if (auth instanceof NextResponse) return auth;

  try {
    await prisma.project.delete({
      where: { id: params.id },
    });

    return NextResponse.json({ message: 'Project deleted successfully' });
  } catch (error) {
    console.error('Error deleting project:', error);
    return NextResponse.json(
      { error: 'Failed to delete project' },
      { status: 500 }
    );
  }
}