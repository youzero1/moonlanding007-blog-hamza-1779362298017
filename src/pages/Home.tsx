import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Search, Sparkles } from 'lucide-react';
import { usePosts } from '@/hooks/usePosts';
import PostCard from '@/components/PostCard';
import TagFilter from '@/components/TagFilter';
import { formatDate } from '@/lib/format';

export default function Home() {
  const { posts, allTags } = usePosts();
  const [query, setQuery] = useState('');
  const [activeTag, setActiveTag] = useState<string | null>(null);

  const sorted = useMemo(
    () => [...posts].sort((a, b) => +new Date(b.date) - +new Date(a.date)),
    [posts]
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return sorted.filter((p) => {
      const matchesQuery =
        !q ||
        p.title.toLowerCase().includes(q) ||
        p.excerpt.toLowerCase().includes(q) ||
        p.tags.some((t) => t.toLowerCase().includes(q));
      const matchesTag = !activeTag || p.tags.includes(activeTag);
      return matchesQuery && matchesTag;
    });
  }, [sorted, query, activeTag]);

  const featured = sorted[0];
  const rest = filtered.filter((p) => p.id !== featured?.id);

  return (
    <div className="max-w-6xl mx-auto px-6 py-10">
      {/* Hero */}
      <section className="mb-12">
        <div className="inline-flex items-center gap-2 text-xs uppercase tracking-widest text-moon-accent mb-3">
          <Sparkles size={14} />
          <span>Field notes from orbit</span>
        </div>
        <h1 className="text-4xl sm:text-5xl font-bold tracking-tight leading-tight">
          A quiet blog about <span className="text-moon-accent">space</span>,
          <br className="hidden sm:block" /> design, and looking up.
        </h1>
        <p className="text-moon-muted mt-4 max-w-2xl">
          moonlanding007 is a small, slow journal — essays, notes, and the occasional
          diagram. Read what we have, or write something of your own.
        </p>
      </section>

      {/* Featured */}
      {featured && !query && !activeTag && (
        <Link
          to={`/post/${featured.slug}`}
          className="group block rounded-2xl overflow-hidden border border-moon-border bg-moon-surface mb-14 hover:border-moon-accent/40 transition"
        >
          <div className="grid md:grid-cols-2">
            <div className="aspect-[16/10] md:aspect-auto overflow-hidden">
              <img
                src={featured.cover}
                alt=""
                className="w-full h-full object-cover group-hover:scale-105 transition duration-700"
              />
            </div>
            <div className="p-8 flex flex-col justify-center">
              <span className="text-xs uppercase tracking-widest text-moon-accent mb-2">
                Featured
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight group-hover:text-moon-accent transition">
                {featured.title}
              </h2>
              <p className="text-moon-muted mt-3">{featured.excerpt}</p>
              <p className="text-xs text-moon-muted mt-4">
                {featured.author} · {formatDate(featured.date)} · {featured.readingMinutes} min read
              </p>
            </div>
          </div>
        </Link>
      )}

      {/* Filters */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-8">
        <div className="relative w-full md:max-w-sm">
          <Search
            size={16}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-moon-muted"
          />
          <input
            value={query}
            onChange={(e: React.ChangeEvent<HTMLInputElement>) => setQuery(e.target.value)}
            placeholder="Search posts..."
            className="w-full pl-9 pr-3 py-2 rounded-lg bg-moon-surface border border-moon-border text-sm text-moon-text placeholder:text-moon-muted focus:outline-none focus:border-moon-accent/60"
          />
        </div>
        <TagFilter tags={allTags} active={activeTag} onChange={setActiveTag} />
      </div>

      {/* Grid */}
      {rest.length === 0 ? (
        <div className="text-center py-20 text-moon-muted">
          No posts match your search.
        </div>
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {rest.map((p) => (
            <PostCard key={p.id} post={p} />
          ))}
        </div>
      )}
    </div>
  );
}
