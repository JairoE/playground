'use client'

import { useState } from 'react'
import TestCases from './TestCases'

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

interface OutputPanelProps {
  testCases: TestCase[]
  onRun: () => void
  onSubmit: () => void
  results: TestCaseResult[]
  consoleOutput: string
  consoleError: string
  isRunning: boolean
}

export default function OutputPanel({
  testCases,
  onRun,
  onSubmit,
  results,
  consoleOutput,
  consoleError,
  isRunning,
}: OutputPanelProps) {
  const [activeTab, setActiveTab] = useState<'testcases' | 'console'>('testcases')

  return (
    <div className="flex flex-col h-full bg-dark-panel text-dark-text">
      {/* Tabs */}
      <div className="flex border-b border-dark-border">
        <button
          onClick={() => setActiveTab('testcases')}
          className={`px-6 py-3 text-sm font-medium transition-colors ${
            activeTab === 'testcases'
              ? 'border-b-2 border-dark-accent text-dark-accent'
              : 'text-gray-400 hover:text-dark-text'
          }`}
        >
          Test Cases
        </button>
        <button
          onClick={() => setActiveTab('console')}
          className={`px-6 py-3 text-sm font-medium transition-colors ${
            activeTab === 'console'
              ? 'border-b-2 border-dark-accent text-dark-accent'
              : 'text-gray-400 hover:text-dark-text'
          }`}
        >
          Console
        </button>
      </div>

      {/* Actions */}
      <div className="px-4 py-3 border-b border-dark-border flex gap-2">
        <button
          onClick={onRun}
          disabled={isRunning}
          className="px-4 py-2 bg-dark-accent text-white rounded text-sm hover:bg-blue-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
        >
          Run
        </button>
        <button
          onClick={onSubmit}
          disabled={isRunning}
          className="px-4 py-2 bg-green-600 text-white rounded text-sm hover:bg-green-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
        >
          Submit
        </button>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto p-6">
        {activeTab === 'testcases' && (
          <TestCases
            testCases={testCases}
            results={results}
            isRunning={isRunning}
          />
        )}

        {activeTab === 'console' && (
          <div className="space-y-4">
            {consoleError && (
              <div>
                <h3 className="text-lg font-semibold mb-2 text-red-400">Error</h3>
                <pre className="bg-red-900/20 border border-red-800 p-4 rounded text-sm overflow-x-auto">
                  {consoleError}
                </pre>
              </div>
            )}
            {consoleOutput && (
              <div>
                <h3 className="text-lg font-semibold mb-2">Output</h3>
                <pre className="bg-dark-bg border border-dark-border p-4 rounded text-sm overflow-x-auto">
                  {consoleOutput}
                </pre>
              </div>
            )}
            {!consoleOutput && !consoleError && (
              <div className="text-center py-12 text-gray-400">
                <p>No output yet. Run your code to see results.</p>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  )
}


