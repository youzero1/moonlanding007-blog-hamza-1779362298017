import { useParams, Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, Clock, User, Calendar } from 'lucide-react';
import { usePosts } from '@/hooks/usePosts';
import { formatDate } from '@/lib/format';
import PostCard from '@/components/PostCard';

function renderContent(content: string) {
  // very small markdown-ish renderer for headings, blockquotes, lists, paragraphs
  const lines = content.split(/\n/);
  const blocks: any[] = [];
  let para: string[] = [];
  let list: string[] | null = null;

  const flushPara = () => {
    if (para.length) {
      blocks.push({ type: 'p', text: para.join(' ') });
      para = [];
    }
  };
  const flushList = () => {
    if (list && list.length) {
      blocks.push({ type: 'ul', items: list });
      list = null;
    }
  };

  for (const raw of lines) {
    const line = raw.trimEnd();
    if (!line.trim()) {
      flushPara();
      flushList();
      continue;
    }
    if (line.startsWith('## ')) {
      flushPara();
      flushList();
      blocks.push({ type: 'h2', text: line.slice(3) });
    } else if (line.startsWith('### ')) {
      flushPara();
      flushList();
      blocks.push({ type: 'h3', text: line.slice(4) });
    } else if (line.startsWith('> ')) {
      flushPara();
      flushList();
      blocks.push({ type: 'quote', text: line.slice(2) });
    } else if (/^[-*] /.test(line)) {
      flushPara();
      if (!list) list = [];
      list.push(line.replace(/^[-*] /, ''));
    } else if (/^\d+\. /.test(line)) {
      flushPara();
      if (!list) list = [];
      list.push(line.replace(/^\d+\. /, ''));
    } else {
      flushList();
      para.push(line);
    }
  }
  flushPara();
  flushList();

  return blocks.map((b, i) => {
    if (b.type === 'h2') return <h2 key={i}>{b.text}</h2>;
    if (b.type === 'h3') return <h3 key={i}>{b.text}</h3>;
    if (b.type === 'quote') return <blockquote key={i}>{b.text}</blockquote>;
    if (b.type === 'ul')
      return (
        <ul key={i} className="list-disc list-inside space-y-1 mb-4">
          {b.items.map((it: string, j: number) => (
            <li key={j}>{renderInline(it)}</li>
          ))}
        </ul>
      );
    return <p key={i}>{renderInline(b.text)}</p>;
  });
}

function renderInline(text: string) {
  // bold **x** and italics *x*
  const parts: any[] = [];
  const regex = /(\*\*[^*]+\*\*|\*[^*]+\*)/g;
  let lastIndex = 0;
  let m: RegExpExecArray | null;
  let key = 0;
  while ((m = regex.exec(text)) !== null) {
    if (m.index > lastIndex) parts.push(text.slice(lastIndex, m.index));
    const seg = m[0];
    if (seg.startsWith('**')) {
      parts.push(<strong key={key++}>{seg.slice(2, -2)}</strong>);
    } else {
      parts.push(<em key={key++}>{seg.slice(1, -1)}</em>);
    }
    lastIndex = m.index + seg.length;
  }
  if (lastIndex < text.length) parts.push(text.slice(lastIndex));
  return parts;
}

export default function PostPage() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const { getBySlug, posts } = usePosts();
  const post = slug ? getBySlug(slug) : undefined;

  if (!post) {
    return (
      <div className="max-w-3xl mx-auto px-6 py-20 text-center">
        <h1 className="text-2xl font-semibold mb-2">Post not found</h1>
        <p className="text-moon-muted mb-6">
          That post may have drifted out of orbit.
        </p>
        <button
          onClick={() => navigate('/')}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-md bg-moon-accent text-black text-sm font-medium"
        >
          <ArrowLeft size={16} /> Back home
        </button>
      </div>
    );
  }

  const related = posts
    .filter((p) => p.id !== post.id && p.tags.some((t) => post.tags.includes(t)))
    .slice(0, 3);

  return (
    <article className="max-w-3xl mx-auto px-6 py-10">
      <Link
        to="/"
        className="inline-flex items-center gap-1.5 text-sm text-moon-muted hover:text-moon-text mb-8"
      >
        <ArrowLeft size={14} /> Back to all posts
      </Link>

      <div className="flex flex-wrap gap-1.5 mb-4">
        {post.tags.map((tag) => (
          <span
            key={tag}
            className="text-[11px] uppercase tracking-wide px-2 py-0.5 rounded-full bg-moon-surface border border-moon-border text-moon-muted"
          >
            {tag}
          </span>
        ))}
      </div>

      <h1 className="text-3xl sm:text-4xl font-bold tracking-tight leading-tight mb-4">
        {post.title}
      </h1>
      <p className="text-moon-muted text-lg mb-6">{post.excerpt}</p>

      <div className="flex flex-wrap items-center gap-4 text-sm text-moon-muted mb-8 pb-8 border-b border-moon-border">
        <span className="inline-flex items-center gap-1.5">
          <User size={14} /> {post.author}
        </span>
        <span className="inline-flex items-center gap-1.5">
          <Calendar size={14} /> {formatDate(post.date)}
        </span>
        <span className="inline-flex items-center gap-1.5">
          <Clock size={14} /> {post.readingMinutes} min read
        </span>
      </div>

      <div className="rounded-xl overflow-hidden border border-moon-border mb-10">
        <img src={post.cover} alt="" className="w-full aspect-[16/9] object-cover" />
      </div>

      <div className="prose-content text-moon-text">{renderContent(post.content)}</div>

      {related.length > 0 && (
        <section className="mt-16 pt-10 border-t border-moon-border">
          <h2 className="text-xl font-semibold mb-4">Related reading</h2>
          <div className="grid sm:grid-cols-2 gap-3">
            {related.map((r) => (
              <PostCard key={r.id} post={r} variant="compact" />
            ))}
          </div>
        </section>
      )}
    </article>
  );
}
