<template>
  <div class="task-view">
    <h1>Task Details</h1>

    <div v-if="task" class="task-card">
      <p><strong>ID:</strong> {{ task.id }}</p>
      <p><strong>Title:</strong> {{ task.title }}</p>
      <p><strong>Status:</strong> {{ task.completed ? 'Completed' : 'Not completed' }}</p>

      <div class="task-actions">
        <RouterLink :to="'/task/' + task.id + '/complete'" class="action-link">
          Toggle status
        </RouterLink>
        <RouterLink :to="'/task/' + task.id + '/delete'" class="action-link delete">
          Delete
        </RouterLink>
      </div>
    </div>

    <p v-else class="not-found">Task not found</p>

    <RouterLink to="/" class="back-link">← Back to list</RouterLink>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useRoute, RouterLink } from 'vue-router'
import { useTasksStore } from '../stores/tasks.js'

const route = useRoute()
const tasksStore = useTasksStore()

const task = computed(() => {
  return tasksStore.getTaskById(route.params.id)
})
</script>

<style scoped>
h1 {
  margin-bottom: 20px;
}

.task-card {
  background-color: white;
  padding: 20px;
  border-radius: 6px;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
  margin-bottom: 20px;
}

.task-card p {
  margin-bottom: 10px;
}

.task-actions {
  display: flex;
  gap: 10px;
  margin-top: 20px;
}

.action-link {
  padding: 8px 16px;
  background-color: #4a90e2;
  color: white;
  border-radius: 4px;
  text-decoration: none;
}

.action-link.delete {
  background-color: #e74c3c;
}

.not-found {
  color: #e74c3c;
  margin-bottom: 20px;
}

.back-link {
  color: #4a90e2;
}
</style>