import axios from 'axios'

// Create axios instance with base configuration
const api = axios.create({
  baseURL: process.env.NODE_ENV === 'production' 
    ? 'https://your-backend-url.com/api' 
    : 'http://localhost:3000',
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
})

// Request interceptor
api.interceptors.request.use(
  (config) => {
    console.log('API Request:', config.method?.toUpperCase(), config.url)
    return config
  },
  (error) => {
    return Promise.reject(error)
  }
)

// Response interceptor
api.interceptors.response.use(
  (response) => {
    console.log('API Response:', response.status, response.config.url)
    return response
  },
  (error) => {
    console.error('API Error:', error.response?.status, error.config?.url)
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

// User registration API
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