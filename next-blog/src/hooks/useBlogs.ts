import { useState, useEffect } from 'react';
import type { BlogPost } from '../types';

const STORAGE_KEY = 'next_blog_posts';

export function useBlogs() {
  const [blogs, setBlogs] = useState<BlogPost[]>(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        try {
          return JSON.parse(saved);
        } catch (e) {
          return [];
        }
      }
    }
    return [];
  });

  // Track if we're mounted to avoid hydration mismatches with localStorage
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  useEffect(() => {
    if (isMounted) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(blogs));
    }
  }, [blogs, isMounted]);

  const addBlog = (title: string, content: string) => {
    const newBlog: BlogPost = {
      id: crypto.randomUUID(),
      title,
      content,
      createdAt: Date.now(),
    };
    setBlogs((prev) => [newBlog, ...prev]);
  };

  const updateBlog = (id: string, title: string, content: string) => {
    setBlogs((prev) => prev.map(blog => 
      blog.id === id ? { ...blog, title, content } : blog
    ));
  };

  const deleteBlog = (id: string) => {
    setBlogs((prev) => prev.filter(blog => blog.id !== id));
  };

  return { blogs, addBlog, updateBlog, deleteBlog, isMounted };
}
