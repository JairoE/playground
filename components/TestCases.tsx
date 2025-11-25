'use client'

interface TestCase {
  input: string
  expectedOutput: string
  isHidden: boolean
}

interface TestCaseResult {
  input: string
  expectedOutput: string
  actualOutput: string
  passed: boolean
  runtime?: number
  memory?: number
}

interface TestCasesProps {
  testCases: TestCase[]
  results: TestCaseResult[]
  isRunning: boolean
}

export default function TestCases({ testCases, results, isRunning }: TestCasesProps) {
  const visibleTestCases = testCases.filter((tc) => !tc.isHidden)
  const hiddenCount = testCases.filter((tc) => tc.isHidden).length

  return (
    <div className="space-y-4">
      <h3 className="text-lg font-semibold">Test Cases</h3>
      
      {isRunning && (
        <div className="text-sm text-gray-400">Running test cases...</div>
      )}

      {visibleTestCases.map((testCase, idx) => {
        const result = results[idx]
        const hasResult = result !== undefined

        return (
          <div
            key={idx}
            className="p-4 bg-dark-bg rounded border border-dark-border"
          >
            <div className="flex items-center justify-between mb-3">
              <span className="text-sm font-medium">Test Case {idx + 1}</span>
              {hasResult && (
                <span
                  className={`px-2 py-1 rounded text-xs ${
                    result.passed
                      ? 'bg-green-900 text-green-300'
                      : 'bg-red-900 text-red-300'
                  }`}
                >
                  {result.passed ? '✓ Passed' : '✗ Failed'}
                </span>
              )}
            </div>

            <div className="space-y-2 text-sm">
              <div>
                <span className="text-gray-400">Input:</span>
                <pre className="mt-1 bg-black/30 p-2 rounded overflow-x-auto">
                  {testCase.input}
                </pre>
              </div>
              <div>
                <span className="text-gray-400">Expected Output:</span>
                <pre className="mt-1 bg-black/30 p-2 rounded overflow-x-auto">
                  {testCase.expectedOutput}
                </pre>
              </div>
              {hasResult && (
                <>
                  <div>
                    <span className="text-gray-400">Your Output:</span>
                    <pre className="mt-1 bg-black/30 p-2 rounded overflow-x-auto">
                      {result.actualOutput || '(empty)'}
                    </pre>
                  </div>
                  {result.runtime !== undefined && (
                    <div className="text-xs text-gray-400">
                      Runtime: {result.runtime}ms | Memory: {result.memory}KB
                    </div>
                  )}
                </>
              )}
            </div>
          </div>
        )
      })}

      {hiddenCount > 0 && (
        <div className="p-4 bg-dark-bg rounded border border-dark-border border-dashed">
          <div className="text-sm text-gray-400">
            {hiddenCount} hidden test case{hiddenCount > 1 ? 's' : ''} will be run on submit
          </div>
        </div>
      )}
    </div>
  )
}


