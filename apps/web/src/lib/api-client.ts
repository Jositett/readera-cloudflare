import { z } from 'zod'
import type { Content, ReadingProgress, Highlight } from '@/types'

const ApiResponseSchema = z.object({
  success: z.boolean(),
  message: z.string().optional(),
  data: z.any().optional(),
  error: z.string().optional(),
})

export type ApiResponse<T = unknown> = z.infer<typeof ApiResponseSchema> & {
  data?: T
}

class ApiClient {
  private baseURL: string
  private token: string | null = null

  constructor(baseURL: string) {
    this.baseURL = baseURL
  }

  setToken(token: string | null) {
    this.token = token
  }

  private getHeaders(): HeadersInit {
    const headers: HeadersInit = {
      'Content-Type': 'application/json',
    }

    if (this.token) {
      headers.Authorization = `Bearer ${this.token}`
    }

    return headers
  }

  private async request<T>(
    endpoint: string,
    options: RequestInit = {}
  ): Promise<ApiResponse<T>> {
    const url = `${this.baseURL}${endpoint}`
    const headers = { ...this.getHeaders(), ...options.headers }

    try {
      const response = await fetch(url, {
        ...options,
        headers,
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.error || 'Request failed')
      }

      return ApiResponseSchema.parse(data) as ApiResponse<T>
    } catch (error) {
      console.error('API request failed:', error)
      throw error
    }
  }

  async get<T>(endpoint: string, params?: Record<string, string | number | boolean>): Promise<ApiResponse<T>> {
    const url = params ? `${endpoint}?${new URLSearchParams(params as Record<string, string>).toString()}` : endpoint
    return this.request<T>(url, { method: 'GET' })
  }

  async post<T>(endpoint: string, data?: unknown): Promise<ApiResponse<T>> {
    return this.request<T>(endpoint, {
      method: 'POST',
      body: JSON.stringify(data),
    })
  }

  async put<T>(endpoint: string, data?: unknown): Promise<ApiResponse<T>> {
    return this.request<T>(endpoint, {
      method: 'PUT',
      body: JSON.stringify(data),
    })
  }

  async delete<T>(endpoint: string): Promise<ApiResponse<T>> {
    return this.request<T>(endpoint, { method: 'DELETE' })
  }

  // Content-related methods
  async getContent(params?: Record<string, string | number | boolean>): Promise<ApiResponse<{ contents: Content[]; total: number; hasMore: boolean; page: number; limit: number }>> {
    const url = params ? `/content?${new URLSearchParams(params as Record<string, string>).toString()}` : '/content'
    return this.request(url, { method: 'GET' })
  }

  async getContentById(id: string): Promise<ApiResponse<Content>> {
    return this.request(`/content/${id}`, { method: 'GET' })
  }

  async createContent(data: Omit<Content, 'id' | 'author' | 'createdAt' | 'updatedAt' | 'viewCount' | 'likeCount'>): Promise<ApiResponse<Content>> {
    return this.request('/content', {
      method: 'POST',
      body: JSON.stringify(data),
    })
  }

  async updateContent(id: string, data: Partial<Content>): Promise<ApiResponse<Content>> {
    return this.request(`/content/${id}`, {
      method: 'PUT',
      body: JSON.stringify(data),
    })
  }

  async deleteContent(id: string): Promise<ApiResponse<{ success: boolean }>> {
    return this.request(`/content/${id}`, { method: 'DELETE' })
  }

  // Progress-related methods
  async updateProgress(data: Omit<ReadingProgress, 'id' | 'createdAt' | 'updatedAt'>): Promise<ApiResponse<ReadingProgress>> {
    return this.request('/progress', {
      method: 'POST',
      body: JSON.stringify(data),
    })
  }

  async getProgress(contentId: string): Promise<ApiResponse<ReadingProgress>> {
    return this.request(`/progress/${contentId}`, { method: 'GET' })
  }

  // Highlight-related methods
  async createHighlight(data: Omit<Highlight, 'id' | 'createdAt' | 'updatedAt'>): Promise<ApiResponse<Highlight>> {
    return this.request('/highlights', {
      method: 'POST',
      body: JSON.stringify(data),
    })
  }

  async updateHighlight(id: string, data: Partial<Highlight>): Promise<ApiResponse<Highlight>> {
    return this.request(`/highlights/${id}`, {
      method: 'PUT',
      body: JSON.stringify(data),
    })
  }

  async deleteHighlight(id: string): Promise<ApiResponse<{ success: boolean }>> {
    return this.request(`/highlights/${id}`, { method: 'DELETE' })
  }

  async getHighlights(contentId: string): Promise<ApiResponse<Highlight[]>> {
    return this.request(`/highlights/content/${contentId}`, { method: 'GET' })
  }
}

export const apiClient = new ApiClient(import.meta.env.VITE_API_BASE_URL)