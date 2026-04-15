import axios from 'axios'

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000/api'

export const chatApi = {
  sendMessage: async (message) => {
    try {
      const response = await axios.post(`${API_BASE_URL}/chat`, {
        message
      })
      return response.data
    } catch (error) {
      console.error('API Error:', error)
      throw error
    }
  }
}