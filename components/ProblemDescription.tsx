'use client'

import { useState } from 'react'

interface ProblemDescriptionProps {
  problem: {
    id: string
    title: string
    difficulty: string
    description: string
    examples: Array<{
      input: string
      output: string
      explanation?: string
    }>
    companies: string[]
  }
  submissions?: Array<{
    id: string
    status: string
    runtime: number | null
    memory: number | null
    createdAt: string
  }>
}

export default function ProblemDescription({
  problem,
  submissions = [],
}: ProblemDescriptionProps) {
  const [activeTab, setActiveTab] = useState<'description' | 'solution' | 'submissions'>('description')
  
  const isCompleted = submissions.some((s) => s.status === 'Accepted')

  return (
    <div className="flex flex-col h-full bg-dark-panel text-dark-text">
      {/* Header */}
      <div className="px-6 py-4 border-b border-dark-border">
        <div className="flex items-center justify-between mb-2">
          <h1 className="text-2xl font-bold">{problem.title}</h1>
          {isCompleted && (
            <span className="px-2 py-1 bg-green-900 text-green-300 rounded text-sm">
              ✓ Completed
            </span>
          )}
        </div>
        <div className="flex items-center gap-3">
          <span
            className={`px-2 py-1 rounded text-sm ${
              problem.difficulty === 'Easy'
                ? 'bg-green-900 text-green-300'
                : problem.difficulty === 'Medium'
                ? 'bg-yellow-900 text-yellow-300'
                : 'bg-red-900 text-red-300'
            }`}
          >
            {problem.difficulty}
          </span>
          {problem.companies.length > 0 && (
            <span className="text-sm text-gray-400">
              Asked at: {problem.companies.join(', ')}
            </span>
          )}
        </div>
      </div>

      {/* Tabs */}
      <div className="flex border-b border-dark-border">
        <button
          onClick={() => setActiveTab('description')}
          className={`px-6 py-3 text-sm font-medium transition-colors ${
            activeTab === 'description'
              ? 'border-b-2 border-dark-accent text-dark-accent'
              : 'text-gray-400 hover:text-dark-text'
          }`}
        >
          Description
        </button>
        <button
          onClick={() => setActiveTab('solution')}
          className={`px-6 py-3 text-sm font-medium transition-colors ${
            activeTab === 'solution'
              ? 'border-b-2 border-dark-accent text-dark-accent'
              : 'text-gray-400 hover:text-dark-text'
          }`}
        >
          Solution
        </button>
        <button
          onClick={() => setActiveTab('submissions')}
          className={`px-6 py-3 text-sm font-medium transition-colors ${
            activeTab === 'submissions'
              ? 'border-b-2 border-dark-accent text-dark-accent'
              : 'text-gray-400 hover:text-dark-text'
          }`}
        >
          Submissions ({submissions.length})
        </button>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto p-6">
        {activeTab === 'description' && (
          <div className="space-y-6">
            <div>
              <h2 className="text-lg font-semibold mb-3">Requirements</h2>
              <div
                className="prose prose-invert max-w-none"
                dangerouslySetInnerHTML={{ __html: problem.description }}
              />
            </div>

            {problem.examples.length > 0 && (
              <div>
                <h2 className="text-lg font-semibold mb-3">Examples</h2>
                {problem.examples.map((example, idx) => (
                  <div key={idx} className="mb-4 p-4 bg-dark-bg rounded border border-dark-border">
                    <div className="mb-2">
                      <span className="text-sm font-medium text-gray-400">Input:</span>
                      <pre className="mt-1 text-sm bg-black/30 p-2 rounded overflow-x-auto">
                        {example.input}
                      </pre>
                    </div>
                    <div className="mb-2">
                      <span className="text-sm font-medium text-gray-400">Output:</span>
                      <pre className="mt-1 text-sm bg-black/30 p-2 rounded overflow-x-auto">
                        {example.output}
                      </pre>
                    </div>
                    {example.explanation && (
                      <div>
                        <span className="text-sm font-medium text-gray-400">Explanation:</span>
                        <p className="mt-1 text-sm">{example.explanation}</p>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}

            <div>
              <h2 className="text-lg font-semibold mb-3">Notes</h2>
              <ul className="list-disc list-inside space-y-2 text-sm text-gray-400">
                <li>Use the Run button to test your code against visible test cases</li>
                <li>Use the Submit button to run against all test cases</li>
                <li>Code is auto-saved every 2 seconds</li>
                <li>Press Cmd/Ctrl + Enter to run code</li>
              </ul>
            </div>
          </div>
        )}

        {activeTab === 'solution' && (
          <div className="text-center py-12 text-gray-400">
            <p>Solution approach will be shown here after you solve the problem.</p>
          </div>
        )}

        {activeTab === 'submissions' && (
          <div className="space-y-3">
            {submissions.length === 0 ? (
              <div className="text-center py-12 text-gray-400">
                <p>No submissions yet.</p>
              </div>
            ) : (
              submissions.map((submission) => (
                <div
                  key={submission.id}
                  className="p-4 bg-dark-bg rounded border border-dark-border"
                >
                  <div className="flex items-center justify-between mb-2">
                    <span
                      className={`px-2 py-1 rounded text-xs ${
                        submission.status === 'Accepted'
                          ? 'bg-green-900 text-green-300'
                          : 'bg-red-900 text-red-300'
                      }`}
                    >
                      {submission.status}
                    </span>
                    <span className="text-xs text-gray-400">
                      {new Date(submission.createdAt).toLocaleString()}
                    </span>
                  </div>
                  {submission.runtime !== null && (
                    <div className="text-sm text-gray-400">
                      Runtime: {submission.runtime}ms | Memory: {submission.memory}KB
                    </div>
                  )}
                </div>
              ))
            )}
          </div>
        )}
      </div>
    </div>
  )
}


