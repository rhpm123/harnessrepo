import type { Server } from 'node:http'
import { createApp } from '../../src/api/index'

export async function createTestClient() {
  const app = createApp()
  const server = app.listen(0)

  await new Promise<void>((resolve, reject) => {
    server.once('listening', () => resolve())
    server.once('error', reject)
  })

  const address = server.address()
  if (!address || typeof address === 'string') {
    throw new Error('Unable to determine test server address')
  }

  const port = Number(address.port)

  const requestJson = async (path: string, init?: RequestInit) => {
    const response = await fetch(`http://127.0.0.1:${port}${path}`, {
      headers: {
        'content-type': 'application/json',
        ...(init?.headers ?? {}),
      },
      ...init,
    })

    const body = await response.json()
    return { response, body }
  }

  const close = async () => {
    await closeServer(server)
  }

  return { requestJson, close }
}

export async function requestJson(path: string, init?: RequestInit) {
  const client = await createTestClient()

  try {
    return await client.requestJson(path, init)
  } finally {
    await client.close()
  }
}

function closeServer(server: Server) {
  return new Promise<void>((resolve, reject) => {
    server.close((error) => {
      if (error) {
        reject(error)
        return
      }
      resolve()
    })
  })
}
