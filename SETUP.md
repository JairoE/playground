# Quick Setup Guide

Follow these steps to get the platform running:

## 1. Install Dependencies

```bash
# Install frontend dependencies
npm install

# Install backend dependencies
cd backend
npm install
cd ..
```

## 2. Set Up Environment Variables

Create a `.env` file in the root directory:

```env
JUDGE0_API_URL=https://judge0-ce.p.rapidapi.com
RAPIDAPI_KEY=your_rapid_api_key_here
DATABASE_URL=postgresql://user:password@localhost:5432/coderpad_db
NEXT_PUBLIC_BACKEND_URL=http://localhost:5000
```

**Important:** 
- Replace `your_rapid_api_key_here` with your actual RapidAPI key
- Update `DATABASE_URL` with your PostgreSQL credentials
- Create the database first: `createdb coderpad_db` (or use your preferred method)

## 3. Set Up Database

```bash
# Generate Prisma client
npm run db:generate

# Push schema to database (creates tables)
npm run db:push

# Seed with sample problem
npm run db:seed
```

## 4. Start the Application

**Terminal 1 - Start Backend:**
```bash
npm run backend
```

**Terminal 2 - Start Frontend:**
```bash
npm run dev
```

## 5. Access the Application

- Frontend: http://localhost:3000
- Backend API: http://localhost:5000

## Troubleshooting

### Backend won't start
- Check that `.env` file exists and has correct values
- Verify RapidAPI key is valid
- Ensure port 5000 is not in use

### Database errors
- Ensure PostgreSQL is running
- Verify DATABASE_URL is correct
- Check database exists: `psql -l` should show `coderpad_db`

### Code execution fails
- Verify backend server is running
- Check RapidAPI subscription is active
- Review backend console for error messages

### Frontend build errors
- Run `npm install` again
- Clear `.next` folder: `rm -rf .next`
- Check Node.js version (18+ required)

## Next Steps

1. Visit http://localhost:3000 to see the problem list
2. Click on "Contact Form" problem to start coding
3. Write your solution in the editor
4. Click "Run" to test against visible test cases
5. Click "Submit" to run against all test cases

Enjoy coding! 🚀


