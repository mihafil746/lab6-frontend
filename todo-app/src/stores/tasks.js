import { defineStore } from 'pinia'
import { ref } from 'vue'
import {
  createTaskOnServer,
  updateTaskOnServer,
  deleteTaskOnServer
} from '../api/tasksApi.js'

const STORAGE_KEY = 'todo-tasks'

function loadFromStorage() {
  const saved = localStorage.getItem(STORAGE_KEY)
  if (saved) {
    return JSON.parse(saved)
  }
  return []
}

function saveToStorage(tasks) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks))
}

export const useTasksStore = defineStore('tasks', () => {
  const tasks = ref(loadFromStorage())
  const isLoading = ref(false)
  const errorMessage = ref('')

  function getNextId() {
    if (tasks.value.length === 0) {
      return 1
    }
    let maxId = 0
    for (let i = 0; i < tasks.value.length; i++) {
      if (tasks.value[i].id > maxId) {
        maxId = tasks.value[i].id
      }
    }
    return maxId + 1
  }

  function getTaskById(id) {
    const numericId = Number(id)
    for (let i = 0; i < tasks.value.length; i++) {
      if (tasks.value[i].id === numericId) {
        return tasks.value[i]
      }
    }
    return null
  }

  async function addTask(title) {
    isLoading.value = true
    errorMessage.value = ''
    try {
      await createTaskOnServer(title)
      const newTask = {
        id: getNextId(),
        title: title,
        completed: false
      }
      tasks.value.push(newTask)
      saveToStorage(tasks.value)
    } catch (error) {
      errorMessage.value = 'Failed to add task'
    } finally {
      isLoading.value = false
    }
  }

  async function toggleTask(id) {
    const task = getTaskById(id)
    if (task === null) {
      return
    }
    isLoading.value = true
    errorMessage.value = ''
    try {
      await updateTaskOnServer(id, !task.completed)
      task.completed = !task.completed
      saveToStorage(tasks.value)
    } catch (error) {
      errorMessage.value = 'Failed to update task'
    } finally {
      isLoading.value = false
    }
  }

  async function removeTask(id) {
    isLoading.value = true
    errorMessage.value = ''
    try {
      await deleteTaskOnServer(id)
      const numericId = Number(id)
      const newTasks = []
      for (let i = 0; i < tasks.value.length; i++) {
        if (tasks.value[i].id !== numericId) {
          newTasks.push(tasks.value[i])
        }
      }
      tasks.value = newTasks
      saveToStorage(tasks.value)
    } catch (error) {
      errorMessage.value = 'Failed to delete task'
    } finally {
      isLoading.value = false
    }
  }

  return {
    tasks,
    isLoading,
    errorMessage,
    getTaskById,
    addTask,
    toggleTask,
    removeTask
  }
})