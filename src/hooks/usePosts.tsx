import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import type { Post } from '@/types';
import { seedPosts } from '@/lib/seed';

type PostsContextValue = {
  posts: Post[];
  addPost: (post: Post) => void;
  getBySlug: (slug: string) => Post | undefined;
  allTags: string[];
};

const PostsContext = createContext<PostsContextValue | undefined>(undefined);

const STORAGE_KEY = 'moonlanding007:posts:v1';

function loadPosts(): Post[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return seedPosts;
    const parsed = JSON.parse(raw) as Post[];
    if (!Array.isArray(parsed) || parsed.length === 0) return seedPosts;
    return parsed;
  } catch {
    return seedPosts;
  }
}

export function PostsProvider({ children }: { children: any }) {
  const [posts, setPosts] = useState<Post[]>(() => loadPosts());

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(posts));
    } catch {
      // ignore
    }
  }, [posts]);

  const value = useMemo<PostsContextValue>(() => {
    return {
      posts,
      addPost: (post: Post) => setPosts((prev) => [post, ...prev]),
      getBySlug: (slug: string) => posts.find((p) => p.slug === slug),
      allTags: Array.from(new Set(posts.flatMap((p) => p.tags))).sort(),
    };
  }, [posts]);

  return <PostsContext.Provider value={value}>{children}</PostsContext.Provider>;
}

export function usePosts(): PostsContextValue {
  const ctx = useContext(PostsContext);
  if (!ctx) throw new Error('usePosts must be used within PostsProvider');
  return ctx;
}
