<script setup lang="ts">
// This starter template is using Vue 3 <script setup> SFCs
// Check out https://vuejs.org/api/sfc-script-setup.html#script-setup
</script>

<template>
  <div class="min-h-screen bg-gray-50 text-gray-900">
    <header class="bg-white shadow-sm sticky top-0 z-10">
      <div class="max-w-4xl mx-auto px-4 py-4 flex justify-between items-center">
        <router-link to="/" class="text-2xl font-bold text-green-600">VueBlog</router-link>
        <router-link to="/new" class="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition">New Post</router-link>
      </div>
    </header>
    <main class="max-w-4xl mx-auto px-4 py-8">
      <router-view></router-view>
    </main>
  </div>
</template>
