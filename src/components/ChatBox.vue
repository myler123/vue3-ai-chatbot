<template>
  <div class="chat-box">
    <div class="messages-container">
      <div
        v-for="message in messages"
        :key="message.id"
        :class="['message', message.sender]"
      >
        <div class="message-bubble">
          {{ message.text }}
        </div>
        <span class="timestamp">{{ formatTime(message.timestamp) }}</span>
      </div>
      <div v-if="loading" class="message ai">
        <div class="message-bubble typing">
          <span></span><span></span><span></span>
        </div>
      </div>
    </div>
    <div ref="messagesEnd"></div>
  </div>
</template>

<script setup>
import { watch, ref } from 'vue'
import { useChatStore } from '../stores/chatStore'

const chatStore = useChatStore()
const messagesEnd = ref(null)

const messages = chatStore.messages
const loading = chatStore.loading

const scrollToBottom = () => {
  messagesEnd.value?.scrollIntoView({ behavior: 'smooth' })
}

watch(messages, () => {
  setTimeout(scrollToBottom, 0)
})

const formatTime = (date) => {
  return new Date(date).toLocaleTimeString()
}
</script>

<style scoped>
.chat-box {
  flex: 1;
  overflow-y: auto;
  padding: 20px;
  display: flex;
  flex-direction: column;
}

.messages-container {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.message {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 4px;
}

.message.user {
  align-items: flex-end;
}

.message-bubble {
  max-width: 70%;
  padding: 12px 16px;
  border-radius: 12px;
  word-wrap: break-word;
}

.message.ai .message-bubble {
  background: #e0e7ff;
  color: #333;
}

.message.user .message-bubble {
  background: #667eea;
  color: white;
}

.timestamp {
  font-size: 12px;
  color: #999;
}

.typing {
  display: flex;
  gap: 4px;
}

.typing span {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: #667eea;
  animation: typing 1.4s infinite;
}

.typing span:nth-child(2) {
  animation-delay: 0.2s;
}

.typing span:nth-child(3) {
  animation-delay: 0.4s;
}

@keyframes typing {
  0%, 60%, 100% {
    opacity: 0.5;
    transform: translateY(0);
  }
  30% {
    opacity: 1;
    transform: translateY(-10px);
  }
}
</style>