const API_URL = (import.meta.env.VITE_API_URL || 'http://localhost:8000/api').replace(/\/+$/, '')
const BACKEND_URL = API_URL.replace(/\/api$/, '')

export const GOOGLE_AUTH_URL = `${BACKEND_URL}/auth/google/redirect`

export type RegisterData = {
  name: string
  email: string
  password: string
  password_confirmation: string
}

function getXsrfToken() {
  const match = document.cookie.match(/(?:^|; )XSRF-TOKEN=([^;]*)/)
  return match ? decodeURIComponent(match[1]) : ''
}

export async function registerUser(payload: RegisterData) {
  await fetch(`${BACKEND_URL}/sanctum/csrf-cookie`, {
    credentials: 'include',
  })

  const xsrfToken = getXsrfToken()
  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
    Accept: 'application/json',
  }
  if (xsrfToken) {
    headers['X-XSRF-TOKEN'] = xsrfToken
  }

  const res = await fetch(`${API_URL}/register`, {
    method: 'POST',
    credentials: 'include',
    headers,
    body: JSON.stringify(payload),
  })

  const data = await res.json().catch(() => null)
  return { ok: res.ok, status: res.status, data }
}
