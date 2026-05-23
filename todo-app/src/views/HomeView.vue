<template>
  <div class="home">
    <h1>ToDo List</h1>

    <p v-if="tasksStore.isLoading" class="loading">Loading...</p>
    <p v-if="tasksStore.errorMessage" class="error">{{ tasksStore.errorMessage }}</p>

    <p v-if="tasksStore.tasks.length === 0 && !tasksStore.isLoading" class="empty">
      No tasks yet. <RouterLink to="/add">Add your first task</RouterLink>
    </p>

    <div v-else>
      <TaskItem
        v-for="task in tasksStore.tasks"
        :key="task.id"
        :task="task"
      />
    </div>
  </div>
</template>

<script setup>
import { RouterLink } from 'vue-router'
import { useTasksStore } from '../stores/tasks.js'
import TaskItem from '../components/TaskItem.vue'

const tasksStore = useTasksStore()
</script>

<style scoped>
h1 {
  margin-bottom: 20px;
}

.loading {
  color: #4a90e2;
  margin-bottom: 10px;
}

.error {
  color: #e74c3c;
  margin-bottom: 10px;
}

.empty {
  color: #666;
  text-align: center;
  padding: 40px;
}

.empty a {
  color: #4a90e2;
}
</style>