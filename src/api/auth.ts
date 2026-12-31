const API_URL = (import.meta.env.VITE_API_URL || 'http://localhost:8000/api').replace(/\/+$/, '')
const BACKEND_URL = API_URL.replace(/\/api$/, '')

export const GOOGLE_AUTH_URL = `${BACKEND_URL}/auth/google/redirect`

export type AuthUser = {
  id: number
  name: string
  email: string
  email_verified_at: string | null
}

export type RegisterData = {
  name: string
  email: string
  password: string
  password_confirmation: string
}

export type ResetPasswordData = {
  email: string
  token: string
  password: string
  password_confirmation: string
}

function getXsrfToken() {
  const match = document.cookie.match(/(?:^|; )XSRF-TOKEN=([^;]*)/)
  return match ? decodeURIComponent(match[1]) : ''
}

async function getCsrfHeaders(json = true) {
  await fetch(`${BACKEND_URL}/sanctum/csrf-cookie`, {
    credentials: 'include',
  })

  const headers: Record<string, string> = {
    Accept: 'application/json',
  }
  if (json) {
    headers['Content-Type'] = 'application/json'
  }

  const xsrfToken = getXsrfToken()
  if (xsrfToken) {
    headers['X-XSRF-TOKEN'] = xsrfToken
  }

  return headers
}

export async function registerUser(payload: RegisterData) {
  const headers = await getCsrfHeaders()
  const res = await fetch(`${API_URL}/register`, {
    method: 'POST',
    credentials: 'include',
    headers,
    body: JSON.stringify(payload),
  })

  const data = await res.json().catch(() => null)
  return { ok: res.ok, status: res.status, data }
}

export async function loginUser(email: string, password: string) {
  const headers = await getCsrfHeaders()
  const res = await fetch(`${API_URL}/login`, {
    method: 'POST',
    credentials: 'include',
    headers,
    body: JSON.stringify({ email, password }),
  })

  const data = await res.json().catch(() => null)
  return { ok: res.ok, status: res.status, data }
}

export async function logoutUser() {
  const headers = await getCsrfHeaders(false)
  const res = await fetch(`${API_URL}/logout`, {
    method: 'POST',
    credentials: 'include',
    headers,
  })

  return res.ok
}

export async function getCurrentUser(): Promise<AuthUser | null> {
  const res = await fetch(`${API_URL}/user`, {
    credentials: 'include',
    headers: { Accept: 'application/json' },
  })

  if (!res.ok) return null
  return res.json().catch(() => null)
}

export async function forgotPassword(email: string) {
  const headers = await getCsrfHeaders()
  const res = await fetch(`${API_URL}/forgot-password`, {
    method: 'POST',
    credentials: 'include',
    headers,
    body: JSON.stringify({ email }),
  })

  const data = await res.json().catch(() => null)
  return { ok: res.ok, status: res.status, data }
}

export async function resetPassword(payload: ResetPasswordData) {
  const headers = await getCsrfHeaders()
  const res = await fetch(`${API_URL}/reset-password`, {
    method: 'POST',
    credentials: 'include',
    headers,
    body: JSON.stringify(payload),
  })

  const data = await res.json().catch(() => null)
  return { ok: res.ok, status: res.status, data }
}

export function isValidVerificationUrl(url: string) {
  try {
    const parsed = new URL(url)
    const api = new URL(API_URL)
    return parsed.origin === api.origin && parsed.pathname.startsWith(`${api.pathname}/email/verify/`)
  } catch {
    return false
  }
}

export async function verifyEmail(verificationUrl: string) {
  const headers = await getCsrfHeaders(false)
  const res = await fetch(verificationUrl, {
    method: 'POST',
    credentials: 'include',
    headers,
  })

  const data = await res.json().catch(() => null)
  return { ok: res.ok, status: res.status, data }
}

export async function resendVerificationEmail() {
  const headers = await getCsrfHeaders(false)
  const res = await fetch(`${API_URL}/email/verification-notification`, {
    method: 'POST',
    credentials: 'include',
    headers,
  })

  const data = await res.json().catch(() => null)
  return { ok: res.ok, status: res.status, data }
}
