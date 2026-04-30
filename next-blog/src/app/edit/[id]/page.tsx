"use client";

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useBlogs } from '../../../hooks/useBlogs';
import { use } from 'react';

interface EditProps {
  params: Promise<{ id: string }>;
}

export default function EditEntry({ params }: EditProps) {
  const { id } = use(params);
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const router = useRouter();
  const { blogs, updateBlog, isMounted } = useBlogs();

  useEffect(() => {
    if (isMounted) {
      const blog = blogs.find(b => b.id === id);
      if (blog) {
        setTitle(blog.title);
        setContent(blog.content);
      } else {
        router.push('/');
      }
    }
  }, [id, blogs, isMounted, router]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !content.trim() || !id) return;
    
    updateBlog(id, title, content);
    router.push('/');
  };

  if (!isMounted) return null;

  return (
    <div className="max-w-2xl mx-auto">
      <h1 className="text-3xl font-extrabold text-gray-900 mb-8">Edit Post</h1>
      <form onSubmit={handleSubmit} className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 space-y-6">
        <div>
          <label htmlFor="title" className="block text-sm font-medium text-gray-700 mb-2">Title</label>
          <input
            id="title"
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition shadow-sm"
            placeholder="Enter post title"
            required
          />
        </div>
        <div>
          <label htmlFor="content" className="block text-sm font-medium text-gray-700 mb-2">Content</label>
          <textarea
            id="content"
            value={content}
            onChange={(e) => setContent(e.target.value)}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition shadow-sm h-48 resize-y"
            placeholder="Write your post content here..."
            required
          />
        </div>
        <div className="flex justify-end gap-4 pt-4 border-t border-gray-100">
          <button
            type="button"
            onClick={() => router.push('/')}
            className="px-6 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition font-medium"
          >
            Cancel
          </button>
          <button
            type="submit"
            className="px-6 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition shadow-sm font-medium"
          >
            Save Changes
          </button>
        </div>
      </form>
    </div>
  );
}
