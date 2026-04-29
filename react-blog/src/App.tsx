import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import Home from './Home';
import Entry from './Entry';
import Edit from './Edit';
import { useBlogs } from './useBlogs';

function App() {
  const { blogs, addBlog, updateBlog, deleteBlog } = useBlogs();

  return (
    <BrowserRouter>
      <div className="min-h-screen bg-gray-50 text-gray-900">
        <header className="bg-white shadow-sm sticky top-0 z-10">
          <div className="max-w-4xl mx-auto px-4 py-4 flex justify-between items-center">
            <Link to="/" className="text-2xl font-bold text-blue-600">ReactBlog</Link>
            <Link to="/new" className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition">New Post</Link>
          </div>
        </header>
        <main className="max-w-4xl mx-auto px-4 py-8">
          <Routes>
            <Route path="/" element={<Home blogs={blogs} onDelete={deleteBlog} />} />
            <Route path="/new" element={<Entry onAdd={addBlog} />} />
            <Route path="/edit/:id" element={<Edit blogs={blogs} onUpdate={updateBlog} />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  );
}

export default App;
