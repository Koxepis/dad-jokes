interface DadJoke {
  id: string
  joke: string
  status: number
}

export async function fetchDadJoke(): Promise<DadJoke> {
  const response = await fetch('https://icanhazdadjoke.com', {
    headers: { Accept: 'application/json' },
  })

  if (!response.ok) {
    throw new Error('Failed to fetch dad joke')
  }

  return response.json()
}
