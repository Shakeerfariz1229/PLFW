<script setup lang="ts">
import { ref, computed } from 'vue';
import { useBlogs } from '../composables/useBlogs';

const { blogs, deleteBlog } = useBlogs();
const search = ref('');

const recentBlogs = computed(() => {
  return [...blogs.value]
    .filter(blog => blog.title.toLowerCase().includes(search.value.toLowerCase()))
    .sort((a, b) => b.createdAt - a.createdAt)
    .slice(0, 3);
});

const formatDate = (timestamp: number) => {
  return new Date(timestamp).toLocaleDateString();
};
</script>

<template>
  <div>
    <div class="mb-8 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
      <h1 class="text-3xl font-extrabold text-gray-900">Recent Posts</h1>
      <div class="relative w-full md:w-64">
        <input
          type="text"
          placeholder="Search by title..."
          v-model="search"
          class="w-full pl-4 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition shadow-sm"
        />
      </div>
    </div>

    <div v-if="recentBlogs.length === 0" class="text-center py-12 bg-white rounded-2xl shadow-sm border border-gray-100">
      <p class="text-gray-500 text-lg">No posts found.</p>
    </div>
    
    <div v-else class="grid gap-6">
      <article v-for="blog in recentBlogs" :key="blog.id" class="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
        <div class="flex justify-between items-start mb-2">
          <h2 class="text-2xl font-bold text-gray-900">{{ blog.title }}</h2>
          <div class="flex gap-2">
            <router-link :to="`/edit/${blog.id}`" class="text-sm text-green-600 hover:text-green-800 font-medium">Edit</router-link>
            <button @click="deleteBlog(blog.id)" class="text-sm text-red-600 hover:text-red-800 font-medium">Delete</button>
          </div>
        </div>
        <div class="text-sm text-gray-500 mb-4">
          {{ formatDate(blog.createdAt) }}
        </div>
        <p class="text-gray-700 whitespace-pre-wrap">{{ blog.content }}</p>
      </article>
    </div>
  </div>
</template>
