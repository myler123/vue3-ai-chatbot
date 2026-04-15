<template>
  <div class="input-box">
    <input
      v-model="userInput"
      type="text"
      placeholder="输入你的问题..."
      @keyup.enter="sendMessage"
      :disabled="loading"
      class="input-field"
    />
    <button
      @click="sendMessage"
      :disabled="!userInput.trim() || loading"
      class="send-button"
    >
      {{ loading ? '发送中...' : '发送' }}
    </button>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useChatStore } from '../stores/chatStore'

const chatStore = useChatStore()
const userInput = ref('')
const loading = ref(false)

const sendMessage = async () => {
  if (!userInput.value.trim()) return

  const message = userInput.value
  userInput.value = ''
  loading.value = true

  try {
    await chatStore.sendMessage(message)
  } catch (error) {
    console.error('Error sending message:', error)
  } finally {
    loading.value = false
  }
}
</script>

<style scoped>
.input-box {
  display: flex;
  gap: 10px;
  padding: 20px;
  background: #f5f5f5;
  border-top: 1px solid #ddd;
}

.input-field {
  flex: 1;
  padding: 12px 16px;
  border: 1px solid #ddd;
  border-radius: 24px;
  font-size: 14px;
  outline: none;
  transition: all 0.3s ease;
}

.input-field:focus {
  border-color: #667eea;
  box-shadow: 0 0 0 3px rgba(102, 126, 234, 0.1);
}

.input-field:disabled {
  background: #e0e0e0;
  cursor: not-allowed;
}

.send-button {
  padding: 12px 24px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  border: none;
  border-radius: 24px;
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
}

.send-button:hover:not(:disabled) {
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(102, 126, 234, 0.4);
}

.send-button:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}
</style>