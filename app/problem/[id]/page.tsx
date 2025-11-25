'use client'

import { useEffect, useState } from 'react'
import dynamic from 'next/dynamic'
import CodeEditor from '@/components/CodeEditor'
import ProblemDescription from '@/components/ProblemDescription'
import OutputPanel from '@/components/OutputPanel'
import 'allotment/dist/style.css'

const Allotment = dynamic(() => import('allotment'), {
  ssr: false,
})

interface Problem {
  id: string
  title: string
  difficulty: string
  description: string
  examples: Array<{
    input: string
    output: string
    explanation?: string
  }>
  testCases: Array<{
    input: string
    expectedOutput: string
    isHidden: boolean
  }>
  companies: string[]
  submissions?: Array<{
    id: string
    status: string
    runtime: number | null
    memory: number | null
    createdAt: string
  }>
}

interface TestCaseResult {
  input: string
  expectedOutput: string
  actualOutput: string
  passed: boolean
  runtime?: number
  memory?: number
}

export default function ProblemPage({ params }: { params: Promise<{ id: string }> | { id: string } }) {
  const [problem, setProblem] = useState<Problem | null>(null)
  const [code, setCode] = useState('')
  const [language, setLanguage] = useState('javascript')
  const [languageId, setLanguageId] = useState(63)
  const [testResults, setTestResults] = useState<TestCaseResult[]>([])
  const [consoleOutput, setConsoleOutput] = useState('')
  const [consoleError, setConsoleError] = useState('')
  const [isRunning, setIsRunning] = useState(false)
  const [startTime] = useState(Date.now())
  const [elapsedTime, setElapsedTime] = useState(0)
  const [problemId, setProblemId] = useState<string>('')

  useEffect(() => {
    const getParams = async () => {
      const resolvedParams = 'then' in params ? await params : params
      setProblemId(resolvedParams.id)
    }
    getParams()
  }, [params])

  useEffect(() => {
    if (problemId) {
      fetchProblem()
    }
  }, [problemId])

  useEffect(() => {
    const timer = setInterval(() => {
      setElapsedTime(Math.floor((Date.now() - startTime) / 1000))
    }, 1000)
    return () => clearInterval(timer)
  }, [startTime])

  const fetchProblem = async () => {
    if (!problemId) return
    try {
      const response = await fetch(`/api/problems/${problemId}`)
      const data = await response.json()
      setProblem(data)
    } catch (error) {
      console.error('Failed to fetch problem:', error)
    }
  }

  const executeCode = async (input: string) => {
    try {
      const response = await fetch('/api/execute', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          source_code: code,
          language_id: languageId,
          stdin: input,
        }),
      })

      const result = await response.json()

      if (result.stderr) {
        setConsoleError(result.stderr)
        setConsoleOutput('')
      } else {
        setConsoleOutput(result.stdout || '')
        setConsoleError('')
      }

      return result
    } catch (error: any) {
      setConsoleError(error.message || 'Execution failed')
      setConsoleOutput('')
      return null
    }
  }

  const handleRun = async () => {
    if (!problem) return

    setIsRunning(true)
    setTestResults([])
    setConsoleOutput('')
    setConsoleError('')

    const visibleTestCases = problem.testCases.filter((tc) => !tc.isHidden)
    const results: TestCaseResult[] = []

    for (const testCase of visibleTestCases) {
      const result = await executeCode(testCase.input)
      
      if (result) {
        const actualOutput = (result.stdout || '').trim()
        const expectedOutput = testCase.expectedOutput.trim()
        const passed = actualOutput === expectedOutput

        results.push({
          input: testCase.input,
          expectedOutput: testCase.expectedOutput,
          actualOutput,
          passed,
          runtime: result.time ? parseFloat(result.time) * 1000 : undefined,
          memory: result.memory || undefined,
        })
      } else {
        results.push({
          input: testCase.input,
          expectedOutput: testCase.expectedOutput,
          actualOutput: '',
          passed: false,
        })
      }
    }

    setTestResults(results)
    setIsRunning(false)
  }

  const handleSubmit = async () => {
    if (!problem) return

    setIsRunning(true)
    setTestResults([])
    setConsoleOutput('')
    setConsoleError('')

    const allTestCases = problem.testCases
    const results: TestCaseResult[] = []

    for (const testCase of allTestCases) {
      const result = await executeCode(testCase.input)
      
      if (result) {
        const actualOutput = (result.stdout || '').trim()
        const expectedOutput = testCase.expectedOutput.trim()
        const passed = actualOutput === expectedOutput

        results.push({
          input: testCase.isHidden ? '[Hidden]' : testCase.input,
          expectedOutput: testCase.isHidden ? '[Hidden]' : testCase.expectedOutput,
          actualOutput: testCase.isHidden ? '[Hidden]' : actualOutput,
          passed,
          runtime: result.time ? parseFloat(result.time) * 1000 : undefined,
          memory: result.memory || undefined,
        })
      } else {
        results.push({
          input: testCase.isHidden ? '[Hidden]' : testCase.input,
          expectedOutput: testCase.isHidden ? '[Hidden]' : testCase.expectedOutput,
          actualOutput: '',
          passed: false,
        })
      }
    }

    setTestResults(results)

    // Determine overall status
    const allPassed = results.every((r) => r.passed)
    const status = allPassed ? 'Accepted' : 'Wrong Answer'

    // Save submission to database
    try {
      const avgRuntime = results.reduce((sum, r) => sum + (r.runtime || 0), 0) / results.length
      const avgMemory = results.reduce((sum, r) => sum + (r.memory || 0), 0) / results.length

      await fetch('/api/submissions', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          problemId: problem.id,
          code,
          language,
          status,
          runtime: avgRuntime,
          memory: avgMemory,
        }),
      })

      // Refresh problem to get updated submissions
      fetchProblem()
    } catch (error) {
      console.error('Failed to save submission:', error)
    }

    setIsRunning(false)
  }

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins}:${secs.toString().padStart(2, '0')}`
  }

  if (!problem) {
    return (
      <div className="flex items-center justify-center h-screen bg-dark-bg text-dark-text">
        <div>Loading problem...</div>
      </div>
    )
  }

  return (
    <div className="h-screen flex flex-col bg-dark-bg">
      {/* Top bar */}
      <div className="h-12 bg-dark-panel border-b border-dark-border flex items-center justify-between px-4">
        <div className="flex items-center gap-4">
          <span className="text-sm font-medium">{problem.title}</span>
          <span className="text-xs text-gray-400">
            Time: {formatTime(elapsedTime)}
          </span>
        </div>
      </div>

      {/* Three-panel layout */}
      <div className="flex-1 overflow-hidden">
        <Allotment defaultSizes={[400, undefined]}>
          {/* Left Panel - Problem Description */}
          <Allotment.Pane minSize={300}>
            <ProblemDescription
              problem={problem}
              submissions={problem.submissions || []}
            />
          </Allotment.Pane>

          {/* Right side - split into editor and output */}
          <Allotment.Pane>
            <Allotment vertical defaultSizes={[undefined, undefined]}>
              {/* Middle Panel - Code Editor */}
              <Allotment.Pane minSize={400}>
                <CodeEditor
                  language={language}
                  onCodeChange={setCode}
                  onLanguageChange={(lang, langId) => {
                    setLanguage(lang)
                    setLanguageId(langId)
                  }}
                  onRun={handleRun}
                  problemId={problemId || problem.id}
                />
              </Allotment.Pane>

              {/* Right Panel - Output */}
              <Allotment.Pane minSize={400}>
                <OutputPanel
                  testCases={problem.testCases}
                  onRun={handleRun}
                  onSubmit={handleSubmit}
                  results={testResults}
                  consoleOutput={consoleOutput}
                  consoleError={consoleError}
                  isRunning={isRunning}
                />
              </Allotment.Pane>
            </Allotment>
          </Allotment.Pane>
        </Allotment>
      </div>
    </div>
  )
}

