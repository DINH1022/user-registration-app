import axios from 'axios'

// Debug environment variables
console.log('VITE_API_URL:', import.meta.env.VITE_API_URL)
console.log('All env:', import.meta.env)

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:3000',
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
})

api.interceptors.request.use(
  (config) => {
    return config
  },
  (error) => {
    return Promise.reject(error)
  }
)

api.interceptors.response.use(
  (response) => {
    return response
  },
  (error) => {
    return Promise.reject(error)
  }
)

export interface RegisterData {
  email: string
  password: string
}

export interface RegisterResponse {
  statusCode: number
  message: string
  user: {
    email: string
    createdAt: string
  }
}

export interface ApiError {
  response?: {
    data?: {
      message?: string | string[]
      statusCode?: number
    }
    status?: number
  }
  message?: string
}

export const registerUser = async (data: RegisterData): Promise<RegisterResponse> => {
  try {
    const response = await api.post<RegisterResponse>('/user/register', data)
    return response.data
  } catch (error) {
    const apiError = error as ApiError
    
    if (apiError.response?.data?.message) {
      const message = Array.isArray(apiError.response.data.message) 
        ? apiError.response.data.message.join(', ')
        : apiError.response.data.message
      
      throw new Error(message)
    }
    
    throw new Error(apiError.message || 'An unexpected error occurred')
  }
}

export default api