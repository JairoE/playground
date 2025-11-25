import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

async function main() {
  // Create sample problem
  const problem = await prisma.problem.upsert({
    where: { id: 'sample-contact-form' },
    update: {},
    create: {
      id: 'sample-contact-form',
      title: 'Contact Form',
      difficulty: 'Easy',
      description: `
        <p>Building forms is a common task in Front End. In this exercise, we will build a basic 'Contact Us' form, commonly seen on marketing websites for visitors to ask questions or provide feedback.</p>
        
        <h3>Requirements:</h3>
        <ul>
          <li>Name field (required)</li>
          <li>Email field (required, must be valid email format)</li>
          <li>Message field (textarea, required)</li>
          <li>Submit button with text "Send"</li>
          <li>Form submits to API endpoint</li>
          <li>Client-side validation</li>
        </ul>
        
        <p>For this coding challenge, implement a function that validates the form data and returns a success message if all validations pass, or an error message if validation fails.</p>
      `,
      examples: [
        {
          input: 'name=John Doe&email=john@example.com&message=Hello',
          output: 'Form submitted successfully',
          explanation: 'All fields are valid',
        },
        {
          input: 'name=&email=invalid&message=',
          output: 'Validation failed: Name is required, Email is invalid, Message is required',
          explanation: 'Multiple validation errors',
        },
      ],
      testCases: [
        {
          input: 'name=John Doe&email=john@example.com&message=Hello World',
          expectedOutput: 'Form submitted successfully',
          isHidden: false,
        },
        {
          input: 'name=Jane Smith&email=jane@test.com&message=This is a test message',
          expectedOutput: 'Form submitted successfully',
          isHidden: false,
        },
        {
          input: 'name=&email=john@example.com&message=Hello',
          expectedOutput: 'Validation failed: Name is required',
          isHidden: false,
        },
        {
          input: 'name=John&email=invalid-email&message=Test',
          expectedOutput: 'Validation failed: Email is invalid',
          isHidden: false,
        },
        {
          input: 'name=Test&email=test@example.com&message=',
          expectedOutput: 'Validation failed: Message is required',
          isHidden: false,
        },
        {
          input: 'name=Alice&email=alice@company.com&message=Long message here',
          expectedOutput: 'Form submitted successfully',
          isHidden: true,
        },
      ],
      companies: ['Lyft', 'Amazon', 'OpenAI'],
    },
  })

  console.log('Created problem:', problem)
}

main()
  .then(async () => {
    await prisma.$disconnect()
  })
  .catch(async (e) => {
    console.error(e)
    await prisma.$disconnect()
    process.exit(1)
  })


