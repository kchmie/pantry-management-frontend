const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000/api'

export type RegisterData = {
  name: string
  email: string
  password: string
  password_confirmation: string
}

export async function registerUser(payload: RegisterData) {
  const res = await fetch(`${API_URL}/register`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Accept: 'application/json',
    },
    body: JSON.stringify(payload),
  })

  const data = await res.json().catch(() => null)
  return { ok: res.ok, status: res.status, data }
}
