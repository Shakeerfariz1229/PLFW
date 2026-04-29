<script setup lang="ts">
import { ref, onMounted } from 'vue';
import { useRouter, useRoute } from 'vue-router';
import { useBlogs } from '../composables/useBlogs';

const title = ref('');
const content = ref('');
const router = useRouter();
const route = useRoute();
const { blogs, updateBlog } = useBlogs();

const blogId = route.params.id as string;

onMounted(() => {
  const blog = blogs.value.find(b => b.id === blogId);
  if (blog) {
    title.value = blog.title;
    content.value = blog.content;
  } else {
    router.push('/');
  }
});

const handleSubmit = () => {
  if (!title.value.trim() || !content.value.trim() || !blogId) return;
  
  updateBlog(blogId, title.value, content.value);
  router.push('/');
};

const cancel = () => {
  router.push('/');
};
</script>

<template>
  <div class="max-w-2xl mx-auto">
    <h1 class="text-3xl font-extrabold text-gray-900 mb-8">Edit Post</h1>
    <form @submit.prevent="handleSubmit" class="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 space-y-6">
      <div>
        <label for="title" class="block text-sm font-medium text-gray-700 mb-2">Title</label>
        <input
          id="title"
          type="text"
          v-model="title"
          class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition shadow-sm"
          placeholder="Enter post title"
          required
        />
      </div>
      <div>
        <label for="content" class="block text-sm font-medium text-gray-700 mb-2">Content</label>
        <textarea
          id="content"
          v-model="content"
          class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition shadow-sm h-48 resize-y"
          placeholder="Write your post content here..."
          required
        ></textarea>
      </div>
      <div class="flex justify-end gap-4 pt-4 border-t border-gray-100">
        <button
          type="button"
          @click="cancel"
          class="px-6 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition font-medium"
        >
          Cancel
        </button>
        <button
          type="submit"
          class="px-6 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition shadow-sm font-medium"
        >
          Save Changes
        </button>
      </div>
    </form>
  </div>
</template>
