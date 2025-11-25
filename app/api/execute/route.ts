import { NextResponse } from 'next/server'
import { executeCode } from '@/lib/api'

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const { source_code, language_id, stdin } = body

    if (!source_code || !language_id) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      )
    }

    const result = await executeCode({
      source_code,
      language_id,
      stdin,
    })

    return NextResponse.json(result)
  } catch (error: any) {
    return NextResponse.json(
      { error: error.message || 'Code execution failed' },
      { status: 500 }
    )
  }
}


