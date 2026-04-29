import { useState } from 'react';
import type { BlogPost } from './types';
import { Link } from 'react-router-dom';

interface HomeProps {
  blogs: BlogPost[];
  onDelete: (id: string) => void;
}

export default function Home({ blogs, onDelete }: HomeProps) {
  const [search, setSearch] = useState('');

  const filteredBlogs = blogs.filter(blog => 
    blog.title.toLowerCase().includes(search.toLowerCase())
  );

  // Display exactly the last three blog entries based on creation date
  const recentBlogs = [...filteredBlogs]
    .sort((a, b) => b.createdAt - a.createdAt)
    .slice(0, 3);

  return (
    <div>
      <div className="mb-8 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <h1 className="text-3xl font-extrabold text-gray-900">Recent Posts</h1>
        <div className="relative w-full md:w-64">
          <input
            type="text"
            placeholder="Search by title..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-4 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition shadow-sm"
          />
        </div>
      </div>

      {recentBlogs.length === 0 ? (
        <div className="text-center py-12 bg-white rounded-2xl shadow-sm border border-gray-100">
          <p className="text-gray-500 text-lg">No posts found.</p>
        </div>
      ) : (
        <div className="grid gap-6">
          {recentBlogs.map((blog) => (
            <article key={blog.id} className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
              <div className="flex justify-between items-start mb-2">
                <h2 className="text-2xl font-bold text-gray-900" data-testid="blog-title">{blog.title}</h2>
                <div className="flex gap-2">
                  <Link to={`/edit/${blog.id}`} className="text-sm text-blue-600 hover:text-blue-800 font-medium">Edit</Link>
                  <button onClick={() => onDelete(blog.id)} className="text-sm text-red-600 hover:text-red-800 font-medium">Delete</button>
                </div>
              </div>
              <div className="text-sm text-gray-500 mb-4">
                {new Date(blog.createdAt).toLocaleDateString()}
              </div>
              <p className="text-gray-700 whitespace-pre-wrap">{blog.content}</p>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
