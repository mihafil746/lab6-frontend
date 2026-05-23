import { createRouter, createWebHistory } from 'vue-router'

import HomeView from '../views/HomeView.vue'
import AddTaskView from '../views/AddTaskView.vue'
import TaskView from '../views/TaskView.vue'
import DeleteTaskView from '../views/DeleteTaskView.vue'
import CompleteTaskView from '../views/CompleteTaskView.vue'
import AboutView from '../views/AboutView.vue'
import RegisterView from '../views/RegisterView.vue'

const routes = [
  {
    path: '/',
    name: 'home',
    component: HomeView
  },
  {
    path: '/add',
    name: 'add',
    component: AddTaskView
  },
  {
    path: '/task/:id',
    name: 'task',
    component: TaskView
  },
  {
    path: '/task/:id/delete',
    name: 'task-delete',
    component: DeleteTaskView
  },
  {
    path: '/task/:id/complete',
    name: 'task-complete',
    component: CompleteTaskView
  },
  {
    path: '/about',
    name: 'about',
    component: AboutView
  },
  {
    path: '/register',
    name: 'register',
    component: RegisterView
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router