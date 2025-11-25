import { NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const { problemId, code, language, status, runtime, memory } = body

    if (!problemId || !code || !language || !status) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      )
    }

    const submission = await prisma.submission.create({
      data: {
        problemId,
        code,
        language,
        status,
        runtime: runtime ? Math.round(runtime) : null,
        memory: memory ? Math.round(memory) : null,
      },
    })

    return NextResponse.json(submission)
  } catch (error) {
    console.error('Submission error:', error)
    return NextResponse.json(
      { error: 'Failed to save submission' },
      { status: 500 }
    )
  }
}


