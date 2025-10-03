// lib/middleware.ts

import { NextRequest, NextResponse } from 'next/server';
import { getTokenFromRequest, verifyToken } from './auth';
import { prisma } from './prisma';

export async function authMiddleware(req: NextRequest) {
  const token = getTokenFromRequest(req);

  if (!token) {
    return NextResponse.json(
      { error: 'Unauthorized - No token provided' },
      { status: 401 }
    );
  }

  const decoded = verifyToken(token);

  if (!decoded) {
    return NextResponse.json(
      { error: 'Unauthorized - Invalid token' },
      { status: 401 }
    );
  }

  const admin = await prisma.admin.findUnique({
    where: { id: decoded.adminId },
  });

  if (!admin) {
    return NextResponse.json(
      { error: 'Unauthorized - Admin not found' },
      { status: 401 }
    );
  }

  return { admin };
}