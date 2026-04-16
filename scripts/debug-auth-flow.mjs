import { resetDatabase } from '../tests/helpers/db.ts'
import { requestJson } from '../tests/helpers/http.ts'

await resetDatabase()
const email = `flow-${Date.now()}@example.com`

const registerResult = await requestJson('/api/auth/register', {
  method: 'POST',
  body: JSON.stringify({
    email,
    password: 'password123',
    name: 'Flow User',
  }),
})

console.log('register', registerResult.response.status, registerResult.body)

const loginResult = await requestJson('/api/auth/login', {
  method: 'POST',
  body: JSON.stringify({
    email,
    password: 'password123',
  }),
})

console.log('login', loginResult.response.status, loginResult.body)
