import axios, { AxiosError, type InternalAxiosRequestConfig } from 'axios'
import { toast } from 'sonner'
import { apiToasts } from '@/lib/toast'

const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:8080'

export const apiClient = axios.create({
  baseURL: API_BASE,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
})

// Request interceptor - Add auth token
apiClient.interceptors.request.use(
  (config: InternalAxiosRequestConfig) => {
    const token = localStorage.getItem('auth-storage')
    if (token) {
      try {
        const { state } = JSON.parse(token)
        if (state?.user?.token) {
          config.headers.Authorization = `Bearer ${state.user.token}`
        }
      } catch {
        // Ignore parse errors
      }
    }
    return config
  },
  (error) => {
    return Promise.reject(error)
  }
)

// Response interceptor - Handle errors gracefully
apiClient.interceptors.response.use(
  (response) => response.data,
  (error: AxiosError<{ message?: string; error?: string }>) => {
    const originalRequest = error.config
    
    // Build user-friendly error message
    let message = '请求失败'
    let showToast = true

    if (error.response) {
      // Server responded with error status
      const { status, data } = error.response
      
      switch (status) {
        case 400:
          message = data?.message || data?.error || '请求参数错误'
          break
        case 401:
          message = '请先登录'
          // Redirect to login if not already there
          if (window.location.pathname !== '/login') {
            window.location.href = '/login'
          }
          break
        case 403:
          message = '没有权限执行此操作'
          break
        case 404:
          message = data?.message || data?.error || '资源不存在'
          break
        case 422:
          message = data?.message || '数据验证失败'
          break
        case 429:
          message = '请求过于频繁，请稍后再试'
          break
        case 500:
          message = '服务器错误，请稍后重试'
          break
        default:
          message = data?.message || data?.error || '操作失败'
      }
    } else if (error.request) {
      // Network error
      message = '网络连接失败，请检查网络'
      apiToasts.networkError()
      showToast = false
    } else {
      // Something else happened
      message = error.message || '发生未知错误'
    }

    // Log error for debugging
    console.error('API Error:', {
      url: originalRequest?.url,
      method: originalRequest?.method,
      status: error.response?.status,
      message,
      error: error.message,
    })

    // Show toast notification (unless it's a silent request)
    if (showToast && !(originalRequest as any)?.silent) {
      toast.error(message, {
        description: status === 401 ? undefined : '请稍后重试',
        action: status === 401 ? {
          label: '登录',
          onClick: () => window.location.href = '/login',
        } : undefined,
      })
    }

    // Reject with normalized error
    return Promise.reject(new Error(message))
  }
)

// Helper to make silent requests (no error toast)
export function createSilentRequest<T>(config: object): Promise<T> {
  return apiClient({
    ...config,
    silent: true,
  })
}
