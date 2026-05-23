<template>
  <div class="add-view">
    <h1>Add Task</h1>
    <div class="add-form">
      <input
        type="text"
        v-model="newTaskTitle"
        placeholder="New Task"
        class="task-input"
        @keyup.enter="onAdd"
      />
      <button @click="onAdd" :disabled="tasksStore.isLoading" class="add-btn">
        Add
      </button>
    </div>
    <p v-if="tasksStore.errorMessage" class="error">{{ tasksStore.errorMessage }}</p>
    <RouterLink to="/" class="back-link">← Back to list</RouterLink>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter, RouterLink } from 'vue-router'
import { useTasksStore } from '../stores/tasks.js'

const tasksStore = useTasksStore()
const router = useRouter()
const newTaskTitle = ref('')

async function onAdd() {
  const title = newTaskTitle.value.trim()
  if (title === '') {
    return
  }
  await tasksStore.addTask(title)
  if (tasksStore.errorMessage === '') {
    newTaskTitle.value = ''
    router.push('/')
  }
}
</script>

<style scoped>
h1 {
  margin-bottom: 20px;
}

.add-form {
  display: flex;
  gap: 10px;
  margin-bottom: 20px;
}

.task-input {
  flex-grow: 1;
  padding: 10px;
  border: 1px solid #ddd;
  border-radius: 4px;
  font-size: 14px;
}

.add-btn {
  padding: 10px 24px;
  background-color: #4a90e2;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
}

.add-btn:disabled {
  background-color: #aaa;
  cursor: not-allowed;
}

.error {
  color: #e74c3c;
  margin-bottom: 10px;
}

.back-link {
  color: #4a90e2;
}
</style>