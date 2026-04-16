import { createApp } from '../../src/api/index'

export async function requestJson(path: string, init?: RequestInit) {
  const app = createApp()
  const server = app.listen(0)

  try {
    const address = server.address()
    if (!address || typeof address === 'string') {
      throw new Error('Unable to determine test server address')
    }

    const response = await fetch(`http://127.0.0.1:${address.port}${path}`, {
      headers: {
        'content-type': 'application/json',
        ...(init?.headers ?? {}),
      },
      ...init,
    })

    const body = await response.json()
    return { response, body }
  } finally {
    await new Promise<void>((resolve, reject) => {
      server.close((error) => {
        if (error) {
          reject(error)
          return
        }
        resolve()
      })
    })
  }
}
