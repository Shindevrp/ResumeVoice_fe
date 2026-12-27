import { getToken } from './auth'

const API_URL = import.meta.env.VITE_API_URL ?? 'http://localhost:3000/api'

export interface Thread {
  id: string
  title: string
  createdAt: string
  updatedAt: string
}

export interface Message {
  id: string
  content: string
  type: 'user' | 'ai'
  createdAt: string
}

interface ApiOptions extends RequestInit {
  body?: string
}

async function request<T>(path: string, options: ApiOptions = {}): Promise<T> {
  const token = getToken()
  const response = await fetch(`${API_URL}${path}`, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...options.headers,
    },
  })

  if (!response.ok) {
    const payload = await response.json().catch(() => ({ message: 'Something went wrong' }))
    throw new Error(Array.isArray(payload.message) ? payload.message[0] : payload.message)
  }
  return response.json() as Promise<T>
}

export const api = {
  login: (email: string, password: string) => request<{ accessToken: string; user: import('./auth').AuthUser }>('/auth/login', {
    method: 'POST', body: JSON.stringify({ email, password }),
  }),
  threads: () => request<Thread[]>('/threads'),
  messages: (threadId: string) => request<Message[]>(`/threads/${threadId}/messages`),
  sendMessage: (threadId: string, content: string) => request<{ thread: Thread; messages: Message[] }>(`/threads/${threadId}/messages`, {
    method: 'POST', body: JSON.stringify({ content }),
  }),
  deleteThread: (threadId: string) => request<{ success: boolean }>(`/threads/${threadId}`, { method: 'DELETE' }),
}
