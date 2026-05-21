import { Link } from 'react-router-dom';
import { Clock } from 'lucide-react';
import type { Post } from '@/types';
import { formatDate } from '@/lib/format';

type PostCardProps = {
  post: Post;
  variant?: 'default' | 'compact';
};

export default function PostCard({ post, variant = 'default' }: PostCardProps) {
  if (variant === 'compact') {
    return (
      <Link
        to={`/post/${post.slug}`}
        className="flex gap-4 p-3 rounded-lg hover:bg-moon-surface transition group"
      >
        <img
          src={post.cover}
          alt=""
          className="w-20 h-20 object-cover rounded-md border border-moon-border flex-shrink-0"
        />
        <div className="min-w-0">
          <h3 className="font-medium text-moon-text group-hover:text-moon-accent transition line-clamp-2">
            {post.title}
          </h3>
          <p className="text-xs text-moon-muted mt-1">
            {formatDate(post.date)} · {post.readingMinutes} min read
          </p>
        </div>
      </Link>
    );
  }

  return (
    <Link
      to={`/post/${post.slug}`}
      className="group block rounded-xl overflow-hidden border border-moon-border bg-moon-surface hover:border-moon-accent/40 transition"
    >
      <div className="aspect-[16/9] overflow-hidden bg-black">
        <img
          src={post.cover}
          alt=""
          className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
        />
      </div>
      <div className="p-5">
        <div className="flex items-center gap-2 text-xs text-moon-muted mb-2">
          <span>{formatDate(post.date)}</span>
          <span>·</span>
          <span className="inline-flex items-center gap-1">
            <Clock size={12} /> {post.readingMinutes} min
          </span>
        </div>
        <h2 className="text-lg font-semibold text-moon-text group-hover:text-moon-accent transition">
          {post.title}
        </h2>
        <p className="text-sm text-moon-muted mt-2 line-clamp-2">{post.excerpt}</p>
        <div className="mt-4 flex flex-wrap gap-1.5">
          {post.tags.slice(0, 3).map((tag) => (
            <span
              key={tag}
              className="text-[11px] uppercase tracking-wide px-2 py-0.5 rounded-full bg-moon-bg border border-moon-border text-moon-muted"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </Link>
  );
}
