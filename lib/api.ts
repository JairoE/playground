const BACKEND_URL = process.env.NEXT_PUBLIC_BACKEND_URL || 'http://localhost:5000';

export interface ExecuteCodeRequest {
  source_code: string;
  language_id: number;
  stdin?: string;
}

export interface ExecuteCodeResponse {
  stdout: string;
  stderr: string;
  status: string;
  time: string | null;
  memory: number | null;
  exitCode: number | null;
  exitSignal: number | null;
}

export async function executeCode(
  request: ExecuteCodeRequest
): Promise<ExecuteCodeResponse> {
  const response = await fetch(`${BACKEND_URL}/api/execute`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(request),
  });

  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.message || 'Code execution failed');
  }

  return response.json();
}

export interface Problem {
  id: string;
  title: string;
  difficulty: string;
  description: string;
  examples: Array<{
    input: string;
    output: string;
    explanation?: string;
  }>;
  testCases: Array<{
    input: string;
    expectedOutput: string;
    isHidden: boolean;
  }>;
  companies: string[];
  createdAt: string;
}

export async function getProblem(id: string): Promise<Problem> {
  const response = await fetch(`/api/problems/${id}`);
  if (!response.ok) {
    throw new Error('Failed to fetch problem');
  }
  return response.json();
}

export async function getAllProblems(): Promise<Problem[]> {
  const response = await fetch('/api/problems');
  if (!response.ok) {
    throw new Error('Failed to fetch problems');
  }
  return response.json();
}


