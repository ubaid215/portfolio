// app/api/admin/projects/route.ts

import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { authMiddleware } from '@/lib/middleware';

export async function GET(req: NextRequest) {
  const auth = await authMiddleware(req);
  if (auth instanceof NextResponse) return auth;

  try {
    const projects = await prisma.project.findMany({
      include: {
        caseStudy: true,
        media: true,
      },
      orderBy: { order: 'asc' },
    });

    return NextResponse.json(projects);
  } catch (error) {
    console.error('Error fetching projects:', error);
    return NextResponse.json(
      { error: 'Failed to fetch projects' },
      { status: 500 }
    );
  }
}

export async function POST(req: NextRequest) {
  const auth = await authMiddleware(req);
  if (auth instanceof NextResponse) return auth;

  try {
    const data = await req.json();
    const { caseStudy, media, ...projectData } = data;

    const project = await prisma.project.create({
      data: {
        ...projectData,
        caseStudy: caseStudy ? { create: caseStudy } : undefined,
        media: media ? { create: media } : undefined,
      },
      include: {
        caseStudy: true,
        media: true,
      },
    });

    return NextResponse.json(project, { status: 201 });
  } catch (error) {
    console.error('Error creating project:', error);
    return NextResponse.json(
      { error: 'Failed to create project' },
      { status: 500 }
    );
  }
}