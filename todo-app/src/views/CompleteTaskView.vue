<template>
  <div class="message-view">
    <p v-if="isProcessing">Updating...</p>
    <div v-else>
      <h2>Task status has been changed</h2>
      <RouterLink to="/" class="back-link">← Back to list</RouterLink>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRoute, RouterLink } from 'vue-router'
import { useTasksStore } from '../stores/tasks.js'

const route = useRoute()
const tasksStore = useTasksStore()
const isProcessing = ref(true)

onMounted(async () => {
  await tasksStore.toggleTask(route.params.id)
  isProcessing.value = false
})
</script>

<style scoped>
.message-view {
  text-align: center;
  padding: 40px;
}

h2 {
  margin-bottom: 20px;
  color: #4a90e2;
}

.back-link {
  color: #4a90e2;
}
</style>