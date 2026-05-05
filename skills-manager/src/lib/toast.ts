/**
 * Toast notification utilities
 * Wrapper around sonner for consistent toast usage across the app
 */
import { toast } from 'sonner'

// Toast promise options
const defaultLoadingOptions = {
  duration: Infinity,
}

const defaultSuccessOptions = {
  duration: 3000,
}

const defaultErrorOptions = {
  duration: 5000,
}

// Skill-related toasts
export const skillToasts = {
  favorite: {
    add: (skillName: string) => {
      toast.success(`已收藏 "${skillName}"`, {
        description: '可以在收藏列表中找到它',
        ...defaultSuccessOptions,
      })
    },
    remove: (skillName: string) => {
      toast.info(`已取消收藏 "${skillName}"`, {
        ...defaultSuccessOptions,
      })
    },
    requireLogin: () => {
      toast.error('请先登录', {
        description: '登录后即可收藏 Skills',
        action: {
          label: '登录',
          onClick: () => window.location.href = '/login',
        },
        ...defaultErrorOptions,
      })
    },
  },

  install: {
    start: (skillName: string) => {
      toast.loading(`正在安装 "${skillName}"...`, {
        duration: Infinity,
      })
    },
    success: (skillName: string) => {
      toast.success(`"${skillName}" 安装成功!`, {
        description: '开始使用吧',
        ...defaultSuccessOptions,
      })
    },
    error: (skillName: string, error?: string) => {
      toast.error(`"${skillName}" 安装失败`, {
        description: error || '请稍后重试',
        ...defaultErrorOptions,
      })
    },
  },

  copy: {
    command: () => {
      toast.success('命令已复制到剪贴板', {
        duration: 2000,
      })
    },
  },
}

// Auth-related toasts
export const authToasts = {
  login: {
    success: () => {
      toast.success('登录成功', {
        description: '欢迎回来!',
        ...defaultSuccessOptions,
      })
    },
    error: (error?: string) => {
      toast.error('登录失败', {
        description: error || '请检查邮箱和密码',
        ...defaultErrorOptions,
      })
    },
  },

  logout: {
    success: () => {
      toast.success('已退出登录', {
        ...defaultSuccessOptions,
      })
    },
  },

  register: {
    success: () => {
      toast.success('注册成功', {
        description: '请查收验证邮件',
        ...defaultSuccessOptions,
      })
    },
    error: (error?: string) => {
      toast.error('注册失败', {
        description: error || '请稍后重试',
        ...defaultErrorOptions,
      })
    },
  },
}

// API error handler
export const apiToasts = {
  error: (error: unknown, fallbackMessage?: string) => {
    let message = fallbackMessage || '操作失败'
    let description = '请稍后重试'

    if (error instanceof Error) {
      message = error.message || message
      // Try to extract more specific error info
      if ('response' in error && typeof error.response === 'object') {
        const response = error.response as { data?: { message?: string } }
        if (response.data?.message) {
          description = response.data.message
        }
      }
    }

    toast.error(message, {
      description,
      ...defaultErrorOptions,
    })
  },

  networkError: () => {
    toast.error('网络错误', {
      description: '请检查网络连接',
      action: {
        label: '重试',
        onClick: () => window.location.reload(),
      },
      ...defaultErrorOptions,
    })
  },

  serverError: () => {
    toast.error('服务器错误', {
      description: '服务器暂时不可用，请稍后再试',
      ...defaultErrorOptions,
    })
  },
}

// Generic toasts
export const toasts = {
  success: (message: string, description?: string) => {
    toast.success(message, {
      description,
      ...defaultSuccessOptions,
    })
  },

  error: (message: string, description?: string) => {
    toast.error(message, {
      description,
      ...defaultErrorOptions,
    })
  },

  info: (message: string, description?: string) => {
    toast.info(message, {
      description,
      ...defaultSuccessOptions,
    })
  },

  warning: (message: string, description?: string) => {
    toast.warning(message, {
      description,
      ...defaultErrorOptions,
    })
  },

  loading: (message: string) => {
    return toast.loading(message, {
      duration: Infinity,
    })
  },

  promise: <T>(
    promise: Promise<T>,
    messages: {
      loading: string
      success: string | ((data: T) => string)
      error: string | ((error: Error) => string)
    }
  ) => {
    return toast.promise(promise, {
      loading: messages.loading,
      success: typeof messages.success === 'function' 
        ? { render: (data) => messages.success(data) }
        : messages.success,
      error: typeof messages.error === 'function'
        ? { render: (err) => messages.error(err) }
        : messages.error,
    })
  },

  dismiss: (id?: string | number) => {
    toast.dismiss(id)
  },

  dismissAll: () => {
    toast.dismiss()
  },
}
