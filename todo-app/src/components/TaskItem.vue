<template>
  <div class="task-item">
    <input
      type="checkbox"
      :checked="task.completed"
      @change="onToggle"
      class="task-checkbox"
    />
    <RouterLink :to="'/task/' + task.id" class="task-title" :class="{ done: task.completed }">
      {{ task.title }}
    </RouterLink>
    <button class="delete-btn" @click="openPopup">🗑</button>

    <Popup :show="isPopupOpen" @close="closePopup">
      <div class="confirm">
        <h3>Delete?</h3>
        <p>Please ensure and then confirm!</p>
        <div class="confirm-buttons">
          <button class="btn-cancel" @click="closePopup">No, cancel!</button>
          <button class="btn-confirm" @click="confirmDelete">Yes, delete it!</button>
        </div>
      </div>
    </Popup>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { RouterLink } from 'vue-router'
import { useTasksStore } from '../stores/tasks.js'
import Popup from './Popup.vue'

const props = defineProps({
  task: {
    type: Object,
    required: true
  }
})

const tasksStore = useTasksStore()
const isPopupOpen = ref(false)

function openPopup() {
  isPopupOpen.value = true
}

function closePopup() {
  isPopupOpen.value = false
}

function onToggle() {
  tasksStore.toggleTask(props.task.id)
}

function confirmDelete() {
  tasksStore.removeTask(props.task.id)
  closePopup()
}
</script>

<style scoped>
.task-item {
  display: flex;
  align-items: center;
  background-color: white;
  padding: 12px 16px;
  border-radius: 6px;
  margin-bottom: 8px;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
}

.task-checkbox {
  margin-right: 12px;
  width: 18px;
  height: 18px;
  cursor: pointer;
}

.task-title {
  flex-grow: 1;
  color: #333;
  text-decoration: none;
}

.task-title:hover {
  color: #4a90e2;
}

.task-title.done {
  text-decoration: line-through;
  color: #999;
}

.delete-btn {
  background: none;
  border: none;
  cursor: pointer;
  font-size: 18px;
  color: #e74c3c;
  padding: 4px 8px;
}

.confirm {
  text-align: center;
}

.confirm h3 {
  font-size: 24px;
  margin-bottom: 10px;
}

.confirm p {
  margin-bottom: 20px;
  color: #666;
}

.confirm-buttons {
  display: flex;
  gap: 10px;
  justify-content: center;
}

.btn-cancel,
.btn-confirm {
  padding: 10px 20px;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  font-size: 14px;
}

.btn-cancel {
  background-color: #bbb;
  color: white;
}

.btn-confirm {
  background-color: #4a90e2;
  color: white;
}
</style>