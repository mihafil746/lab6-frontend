<template>
  <nav class="nav">
    <RouterLink to="/" class="nav-link">Tasks</RouterLink>
    <RouterLink to="/add" class="nav-link">Add Task</RouterLink>
    <RouterLink to="/about" class="nav-link">About</RouterLink>
    <RouterLink to="/register" class="nav-link">Register</RouterLink>
  </nav>
</template>

<script setup>
import { RouterLink } from 'vue-router'
</script>

<style scoped>
.nav {
  background-color: #333;
  padding: 15px 20px;
  display: flex;
  gap: 20px;
}

.nav-link {
  color: white;
  text-decoration: none;
  padding: 5px 10px;
  border-radius: 4px;
}

.nav-link:hover {
  background-color: #555;
}

.router-link-active {
  background-color: #4a90e2;
}
</style>