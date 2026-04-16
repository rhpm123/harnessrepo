import { resetDatabase } from '../tests/helpers/db.ts'
import { createTestClient } from '../tests/helpers/http.ts'

await resetDatabase()
const email = `flow-${Date.now()}@example.com`
const client = await createTestClient()

try {
  const registerResult = await client.requestJson('/api/auth/register', {
    method: 'POST',
    body: JSON.stringify({
      email,
      password: 'StrongPass123!',
      name: 'Flow User',
    }),
  })

  console.log('register', registerResult.response.status, registerResult.body)

  const loginResult = await client.requestJson('/api/auth/login', {
    method: 'POST',
    body: JSON.stringify({
      email,
      password: 'StrongPass123!',
    }),
  })

  console.log('login', loginResult.response.status, loginResult.body)
} finally {
  await client.close()
}
