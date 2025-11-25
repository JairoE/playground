# CoderPad Clone - Full-Stack Coding Interview Platform

A full-stack coding interview platform built with Next.js, TypeScript, Monaco Editor, and Judge0 API integration.

## Features

- 🎨 **Three-Panel Split Layout**: Resizable panels for problem description, code editor, and output
- 💻 **Monaco Editor**: Full-featured code editor with syntax highlighting, auto-completion, and dark theme
- 🌐 **Multi-Language Support**: JavaScript, Python, Java, C++, TypeScript, Go, Rust
- 🧪 **Test Cases**: Run code against visible test cases or submit for all test cases
- 💾 **Auto-Save**: Code is automatically saved to localStorage every 2 seconds
- ⌨️ **Keyboard Shortcuts**: Cmd/Ctrl + Enter to run code
- 📊 **Real-time Execution**: Code execution via Judge0 API with runtime and memory metrics
- 🎯 **Problem Management**: Full CRUD operations for coding problems
- 📝 **Submission History**: Track all code submissions with status and metrics

## Tech Stack

- **Frontend**: Next.js 14+ (App Router), React, TypeScript, TailwindCSS
- **Code Editor**: Monaco Editor (@monaco-editor/react)
- **Layout**: allotment for resizable panels
- **Backend**: Node.js + Express API
- **Code Execution**: Judge0 API integration
- **Database**: PostgreSQL with Prisma ORM

## Prerequisites

- Node.js 18+ and npm/yarn
- PostgreSQL database
- RapidAPI account with Judge0 API access
- Git

## Setup Instructions

### 1. Clone and Install Dependencies

```bash
npm install
cd backend && npm install && cd ..
```

### 2. Set Up Environment Variables

Create a `.env` file in the root directory:

```env
JUDGE0_API_URL=https://judge0-ce.p.rapidapi.com
RAPIDAPI_KEY=your_rapid_api_key_here
DATABASE_URL=postgresql://user:password@localhost:5432/coderpad_db
NEXT_PUBLIC_BACKEND_URL=http://localhost:5000
```

**Getting Judge0 API Key:**

1. Sign up at [RapidAPI](https://rapidapi.com/)
2. Subscribe to [Judge0 CE API](https://rapidapi.com/judge0-official/api/judge0-ce)
3. Copy your API key to `.env`

### 3. Set Up Database

```bash
# Generate Prisma client
npm run db:generate

# Push schema to database
npm run db:push

# Seed database with sample problem
npm run db:seed
```

### 4. Start Development Servers

**Terminal 1 - Next.js Frontend:**

```bash
npm run dev
```

**Terminal 2 - Express Backend:**

```bash
npm run backend
```

The application will be available at:

- Frontend: http://localhost:3000
- Backend API: http://localhost:5000

## Project Structure

```
/app
  /api
    /execute/route.ts          # Code execution endpoint
    /problems/route.ts         # Problem CRUD
  /problem/[id]/page.tsx       # Main problem solving page
/components
  /CodeEditor.tsx              # Monaco editor wrapper
  /ProblemDescription.tsx      # Left panel
  /OutputPanel.tsx             # Right panel
  /LanguageSelector.tsx        # Language dropdown
  /TestCases.tsx               # Test case display
/lib
  /api.ts                      # API client functions
  /prisma.ts                   # Database client
/backend (separate Express server)
  /server.js
/prisma
  /schema.prisma               # Database schema
  /seed.ts                     # Seed data
```

## Usage

1. **View Problems**: Navigate to the home page to see all available problems
2. **Solve Problem**: Click on a problem to open the coding interface
3. **Write Code**: Use the Monaco editor in the middle panel
4. **Run Tests**: Click "Run" to test against visible test cases
5. **Submit**: Click "Submit" to run against all test cases (including hidden ones)
6. **View Results**: Check the output panel for test results and console output

## Keyboard Shortcuts

- `Cmd/Ctrl + Enter`: Run code
- `?`: Show keyboard shortcuts (to be implemented)

## Language Support

The platform supports the following languages with their Judge0 language IDs:

- JavaScript (Node.js): 63
- Python (3.8+): 71
- Java: 62
- C++ (GCC): 54
- TypeScript: 74
- Go: 60
- Rust: 73

## API Endpoints

### Frontend API Routes (Next.js)

- `GET /api/problems` - Get all problems
- `GET /api/problems/[id]` - Get a specific problem
- `POST /api/execute` - Execute code (proxies to backend)

### Backend API Routes (Express)

- `POST /api/execute` - Execute code via Judge0 API

## Database Schema

### Problem Model

- `id`: Unique identifier
- `title`: Problem title
- `difficulty`: "Easy", "Medium", or "Hard"
- `description`: Problem description (HTML)
- `examples`: Array of example inputs/outputs
- `testCases`: Array of test cases (with hidden flag)
- `companies`: Array of company names
- `createdAt`: Timestamp

### Submission Model

- `id`: Unique identifier
- `problemId`: Reference to problem
- `code`: Submitted code
- `language`: Programming language
- `status`: "Accepted", "Wrong Answer", "Runtime Error", etc.
- `runtime`: Execution time in milliseconds
- `memory`: Memory usage in KB
- `createdAt`: Timestamp

## Development

### Adding a New Problem

You can add problems via the seed file or create them programmatically:

```typescript
await prisma.problem.create({
  data: {
    title: "Your Problem Title",
    difficulty: "Medium",
    description: "Problem description...",
    examples: [...],
    testCases: [...],
    companies: ["Company1", "Company2"],
  },
});
```

### Customizing the Editor

The Monaco editor configuration can be modified in `components/CodeEditor.tsx`:

```typescript
options={{
  fontSize: 14,
  minimap: { enabled: false },
  // ... other options
}}
```

## Troubleshooting

### Code Execution Fails

- Verify your RapidAPI key is correct
- Check that the backend server is running
- Ensure Judge0 API subscription is active

### Database Connection Issues

- Verify PostgreSQL is running
- Check DATABASE_URL format: `postgresql://user:password@host:port/database`
- Ensure database exists

### Split Pane Not Working

- Ensure you're using a modern browser
- Check browser console for errors
- Verify react-split-pane is installed

## License

MIT

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.
