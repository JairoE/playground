const express = require('express');
const cors = require('cors');
const axios = require('axios');
const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '..', '.env') });

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// Judge0 language IDs mapping
const LANGUAGE_IDS = {
  javascript: 63,
  python: 71,
  java: 62,
  cpp: 54,
  typescript: 74,
  go: 60,
  rust: 73,
};

// Poll for submission result
async function pollSubmission(token) {
  const maxAttempts = 20;
  const pollInterval = 1000; // 1 second

  for (let i = 0; i < maxAttempts; i++) {
    try {
      const response = await axios.get(
        `${process.env.JUDGE0_API_URL}/submissions/${token}`,
        {
          headers: {
            'X-RapidAPI-Key': process.env.RAPIDAPI_KEY,
            'X-RapidAPI-Host': 'judge0-ce.p.rapidapi.com',
          },
        }
      );

      const status = response.data.status;
      
      // Status 3 means finished (success or error)
      if (status.id === 3) {
        return {
          stdout: response.data.stdout || '',
          stderr: response.data.stderr || '',
          status: response.data.status.description,
          time: response.data.time,
          memory: response.data.memory,
          exitCode: response.data.exit_code,
          exitSignal: response.data.exit_signal,
        };
      }

      // Wait before next poll
      await new Promise(resolve => setTimeout(resolve, pollInterval));
    } catch (error) {
      console.error('Polling error:', error.message);
      throw new Error('Failed to get submission result');
    }
  }

  throw new Error('Submission timeout');
}

// Execute code endpoint
app.post('/api/execute', async (req, res) => {
  try {
    const { source_code, language_id, stdin } = req.body;

    if (!source_code || !language_id) {
      return res.status(400).json({ error: 'Missing required fields' });
    }

    // Submit code to Judge0
    const submitResponse = await axios.post(
      `${process.env.JUDGE0_API_URL}/submissions`,
      {
        source_code,
        language_id,
        stdin: stdin || '',
      },
      {
        headers: {
          'X-RapidAPI-Key': process.env.RAPIDAPI_KEY,
          'X-RapidAPI-Host': 'judge0-ce.p.rapidapi.com',
          'Content-Type': 'application/json',
        },
      }
    );

    const token = submitResponse.data.token;

    // Poll for results
    const result = await pollSubmission(token);

    res.json(result);
  } catch (error) {
    console.error('Execution error:', error);
    res.status(500).json({
      error: 'Code execution failed',
      message: error.message,
    });
  }
});

// Validate environment variables
if (!process.env.JUDGE0_API_URL || !process.env.RAPIDAPI_KEY) {
  console.error('Error: Missing required environment variables');
  console.error('Please set JUDGE0_API_URL and RAPIDAPI_KEY in your .env file');
  process.exit(1);
}

app.listen(PORT, () => {
  console.log(`Backend server running on port ${PORT}`);
  console.log(`Judge0 API URL: ${process.env.JUDGE0_API_URL}`);
});

