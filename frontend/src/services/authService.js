import api from './api'

const TOKEN_KEY = 'token'
const USER_KEY = 'user'

function getResponseData(response) {
  return response?.data?.data ?? response?.data ?? response
}

function resolveAuthPayload(response) {
  const data = getResponseData(response)
  const token =
    data?.token ||
    data?.access_token ||
    data?.plainTextToken ||
    data?.authorisation?.token ||
    data?.authorization?.token ||
    response?.data?.token ||
    response?.data?.access_token ||
    response?.data?.authorisation?.token ||
    response?.data?.authorization?.token
  const user = data?.user || response?.data?.user || null

  return { token, user }
}

export function getToken() {
  try {
    return localStorage.getItem(TOKEN_KEY)
  } catch {
    return null
  }
}

export function getUser() {
  let storedUser

  try {
    storedUser = localStorage.getItem(USER_KEY)
  } catch {
    return null
  }

  if (!storedUser) {
    return null
  }

  try {
    return JSON.parse(storedUser)
  } catch {
    try {
      localStorage.removeItem(USER_KEY)
    } catch {
      // Ignore storage cleanup failures.
    }

    return null
  }
}

export function setAuthSession(token, user) {
  try {
    if (token) {
      localStorage.setItem(TOKEN_KEY, token)
    }

    if (user) {
      localStorage.setItem(USER_KEY, JSON.stringify(user))
    }
  } catch {
    // Storage may be unavailable; callers still receive the auth payload.
  }
}

export function clearAuthSession() {
  try {
    localStorage.removeItem(TOKEN_KEY)
    localStorage.removeItem(USER_KEY)
  } catch {
    // Ignore storage cleanup failures during logout.
  }
}

export function isAuthenticated() {
  return Boolean(getToken() && getUser())
}

export function isAdmin() {
  return getUser()?.role === 'admin'
}

export function getRedirectPath(user = getUser()) {
  return user?.role === 'admin' ? '/admin' : '/home'
}

export async function register(payload) {
  const response = await api.post('/register', payload)
  return resolveAuthPayload(response)
}

export async function login(credentials) {
  const response = await api.post('/login', credentials)
  const authPayload = resolveAuthPayload(response)

  if (!authPayload.token || !authPayload.user) {
    throw new Error('La réponse de connexion est incomplète.')
  }

  setAuthSession(authPayload.token, authPayload.user)
  return authPayload
}

export async function logout({ redirect = true } = {}) {
  if (getToken()) {
    try {
      await api.post('/logout')
    } catch {
      // Local logout should still complete if the API token is already invalid.
    }
  }

  clearAuthSession()

  if (redirect) {
    window.location.assign('/login')
  }
}
