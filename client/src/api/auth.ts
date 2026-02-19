export async function signup(email: string, password: string, username?: string) {
  const res = await fetch('http://localhost:3000/api/signup', {
    method: 'POST', headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ email, password, username })
  })
  return res.json()
}

export async function login(email: string, password: string) {
  const res = await fetch('http://localhost:3000/api/login', {
    method: 'POST', headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ email, password })
  })
  return res.json()
}

export async function me(token: string) {
  const res = await fetch('http://localhost:3000/api/me', { headers: { Authorization: `Bearer ${token}` } })
  return res.json()
}
