import { NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

export async function GET() {
  try {
    const problems = await prisma.problem.findMany({
      orderBy: { createdAt: 'desc' },
    })
    return NextResponse.json(problems)
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to fetch problems' },
      { status: 500 }
    )
  }
}


