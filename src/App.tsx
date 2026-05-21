import { Routes, Route } from 'react-router-dom';
import Layout from '@/components/Layout';
import Home from '@/pages/Home';
import PostPage from '@/pages/PostPage';
import About from '@/pages/About';
import NewPost from '@/pages/NewPost';
import NotFound from '@/pages/NotFound';
import { PostsProvider } from '@/hooks/usePosts';

export default function App() {
  return (
    <PostsProvider>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="post/:slug" element={<PostPage />} />
          <Route path="about" element={<About />} />
          <Route path="new" element={<NewPost />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </PostsProvider>
  );
}
