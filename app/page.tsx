import Link from 'next/link'
import { prisma } from '@/lib/prisma'

export default async function Home() {
  const problems = await prisma.problem.findMany({
    orderBy: { createdAt: 'desc' },
  })

  return (
    <div className="min-h-screen bg-dark-bg text-dark-text p-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold mb-8">Coding Interview Platform</h1>
        <div className="space-y-4">
          {problems.map((problem) => (
            <Link
              key={problem.id}
              href={`/problem/${problem.id}`}
              className="block p-6 bg-dark-panel rounded-lg border border-dark-border hover:border-dark-accent transition-colors"
            >
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-xl font-semibold mb-2">{problem.title}</h2>
                  <div className="flex items-center gap-4">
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
              </div>
            </Link>
          ))}
        </div>
        {problems.length === 0 && (
          <div className="text-center py-12 text-gray-400">
            <p>No problems available. Run the seed script to add sample problems.</p>
          </div>
        )}
      </div>
    </div>
  )
}


