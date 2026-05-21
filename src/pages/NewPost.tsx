import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Save, ArrowLeft } from 'lucide-react';
import { usePosts } from '@/hooks/usePosts';
import { slugify, estimateReadingMinutes } from '@/lib/format';
import type { Post } from '@/types';

export default function NewPost() {
  const navigate = useNavigate();
  const { addPost, posts } = usePosts();

  const [title, setTitle] = useState('');
  const [author, setAuthor] = useState('Anonymous');
  const [excerpt, setExcerpt] = useState('');
  const [tags, setTags] = useState('');
  const [cover, setCover] = useState(
    'https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?w=1600&q=80'
  );
  const [content, setContent] = useState('');
  const [error, setError] = useState<string | null>(null);

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!title.trim() || !content.trim()) {
      setError('Title and content are required.');
      return;
    }
    let slug = slugify(title);
    if (!slug) slug = `post-${Date.now()}`;
    if (posts.some((p) => p.slug === slug)) {
      slug = `${slug}-${Date.now().toString(36)}`;
    }

    const post: Post = {
      id: `${Date.now()}`,
      slug,
      title: title.trim(),
      author: author.trim() || 'Anonymous',
      excerpt: excerpt.trim() || content.trim().slice(0, 140) + '…',
      cover: cover.trim() || 'https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?w=1600&q=80',
      content: content.trim(),
      date: new Date().toISOString(),
      tags: tags
        .split(',')
        .map((t) => t.trim().toLowerCase())
        .filter(Boolean),
      readingMinutes: estimateReadingMinutes(content),
    };

    addPost(post);
    navigate(`/post/${post.slug}`);
  }

  return (
    <div className="max-w-3xl mx-auto px-6 py-10">
      <button
        onClick={() => navigate(-1)}
        className="inline-flex items-center gap-1.5 text-sm text-moon-muted hover:text-moon-text mb-6"
      >
        <ArrowLeft size={14} /> Back
      </button>

      <h1 className="text-3xl font-bold tracking-tight mb-2">Write a new post</h1>
      <p className="text-moon-muted mb-8">
        Drafts are saved in your browser only. Use <code className="text-moon-accent">## Heading</code>,{' '}
        <code className="text-moon-accent">**bold**</code>, <code className="text-moon-accent">- list</code>,
        and <code className="text-moon-accent">&gt; quote</code>.
      </p>

      <form onSubmit={handleSubmit} className="space-y-5">
        <Field label="Title">
          <input
            value={title}
            onChange={(e: React.ChangeEvent<HTMLInputElement>) => setTitle(e.target.value)}
            placeholder="A quiet revolution"
            className="input"
          />
        </Field>

        <div className="grid sm:grid-cols-2 gap-5">
          <Field label="Author">
            <input
              value={author}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) => setAuthor(e.target.value)}
              className="input"
            />
          </Field>
          <Field label="Tags (comma separated)">
            <input
              value={tags}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) => setTags(e.target.value)}
              placeholder="space, essays"
              className="input"
            />
          </Field>
        </div>

        <Field label="Cover image URL">
          <input
            value={cover}
            onChange={(e: React.ChangeEvent<HTMLInputElement>) => setCover(e.target.value)}
            className="input"
          />
        </Field>

        <Field label="Excerpt (optional)">
          <textarea
            value={excerpt}
            onChange={(e: React.ChangeEvent<HTMLTextAreaElement>) => setExcerpt(e.target.value)}
            rows={2}
            className="input resize-none"
          />
        </Field>

        <Field label="Content">
          <textarea
            value={content}
            onChange={(e: React.ChangeEvent<HTMLTextAreaElement>) => setContent(e.target.value)}
            rows={14}
            placeholder={'## A small step\n\nWrite your thoughts here...'}
            className="input resize-y font-mono text-sm leading-relaxed"
          />
        </Field>

        {error && (
          <div className="text-sm text-red-400 bg-red-500/10 border border-red-500/20 rounded-md px-3 py-2">
            {error}
          </div>
        )}

        <div className="flex items-center justify-end gap-3 pt-2">
          <button
            type="button"
            onClick={() => navigate('/')}
            className="px-4 py-2 rounded-md text-sm text-moon-muted hover:text-moon-text"
          >
            Cancel
          </button>
          <button
            type="submit"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-md bg-moon-accent text-black text-sm font-medium hover:brightness-110"
          >
            <Save size={16} /> Publish
          </button>
        </div>
      </form>

      <style>{`
        .input {
          width: 100%;
          padding: 0.625rem 0.75rem;
          border-radius: 0.5rem;
          background-color: var(--color-moon-surface);
          border: 1px solid var(--color-moon-border);
          color: var(--color-moon-text);
          font-size: 0.875rem;
          outline: none;
        }
        .input:focus {
          border-color: rgba(245, 196, 81, 0.6);
        }
        .input::placeholder { color: var(--color-moon-muted); }
      `}</style>
    </div>
  );
}

function Field({ label, children }: { label: string; children: any }) {
  return (
    <label className="block">
      <span className="block text-xs uppercase tracking-wider text-moon-muted mb-1.5">
        {label}
      </span>
      {children}
    </label>
  );
}
