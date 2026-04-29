import { render, screen } from '@testing-library/react';
import Home from './Home';
import type { BlogPost } from './types';

const mockBlogs: BlogPost[] = [
  { id: '1', title: 'First Blog', content: 'Content 1', createdAt: 1000 },
  { id: '2', title: 'Second Blog', content: 'Content 2', createdAt: 2000 },
  { id: '3', title: 'Third Blog', content: 'Content 3', createdAt: 3000 },
  { id: '4', title: 'Fourth Blog', content: 'Content 4', createdAt: 4000 },
];

describe('Home Component', () => {
  it('correctly renders the blog titles of the last 3 entries', () => {
    render(<Home blogs={mockBlogs} onDelete={() => {}} />);
    
    expect(screen.getByText('Fourth Blog')).toBeInTheDocument();
    expect(screen.getByText('Third Blog')).toBeInTheDocument();
    expect(screen.getByText('Second Blog')).toBeInTheDocument();
    
    expect(screen.queryByText('First Blog')).not.toBeInTheDocument();
  });
});
