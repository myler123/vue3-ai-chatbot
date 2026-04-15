import { defineStore } from 'pinia'
import { ref } from 'vue'
import { chatApi } from '../api/chatApi'

export const useChatStore = defineStore('chat', () => {
  const messages = ref([])
  const loading = ref(false)

  const addMessage = (text, sender = 'user') => {
    messages.value.push({
      id: Date.now(),
      text,
      sender,
      timestamp: new Date()
    })
  }

  const sendMessage = async (message) => {
    addMessage(message, 'user')
    loading.value = true

    try {
      const response = await chatApi.sendMessage(message)
      addMessage(response.reply, 'ai')
    } catch (error) {
      addMessage('抱歉，发生错误了。请稍后重试。', 'ai')
    } finally {
      loading.value = false
    }
  }

  return {
    messages,
    loading,
    addMessage,
    sendMessage
  }
})