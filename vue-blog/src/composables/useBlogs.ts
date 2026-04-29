import { ref, watch } from 'vue';
import type { BlogPost } from '../types';

const STORAGE_KEY = 'vue_blog_posts';

export function useBlogs() {
  const blogs = ref<BlogPost[]>([]);
  
  const saved = localStorage.getItem(STORAGE_KEY);
  if (saved) {
    try {
      blogs.value = JSON.parse(saved);
    } catch (e) {
      blogs.value = [];
    }
  }

  watch(blogs, (newVal) => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(newVal));
  }, { deep: true });

  const addBlog = (title: string, content: string) => {
    const newBlog: BlogPost = {
      id: crypto.randomUUID(),
      title,
      content,
      createdAt: Date.now(),
    };
    blogs.value = [newBlog, ...blogs.value];
  };

  const updateBlog = (id: string, title: string, content: string) => {
    blogs.value = blogs.value.map(blog => 
      blog.id === id ? { ...blog, title, content } : blog
    );
  };

  const deleteBlog = (id: string) => {
    blogs.value = blogs.value.filter(blog => blog.id !== id);
  };

  return { blogs, addBlog, updateBlog, deleteBlog };
}
