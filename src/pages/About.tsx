import { Rocket, Mail, Github } from 'lucide-react';

export default function About() {
  return (
    <div className="max-w-3xl mx-auto px-6 py-16">
      <div className="inline-flex items-center gap-2 text-xs uppercase tracking-widest text-moon-accent mb-3">
        <Rocket size={14} /> About
      </div>
      <h1 className="text-4xl font-bold tracking-tight mb-6">
        A small blog from a quiet corner of the solar system.
      </h1>
      <div className="prose-content text-moon-text">
        <p>
          <strong>moonlanding007</strong> is a slow blog. It is not optimized for the
          algorithm. It is not written by a content team. It is one or two people,
          writing about the things they cannot stop thinking about — space, design,
          long-running systems, and the strange feeling of looking up at night.
        </p>
        <h2>What you will find here</h2>
        <p>
          Essays, field notes, the occasional list. New posts when there is something
          worth saying. No newsletters with subject lines like &quot;You won&apos;t
          believe what Voyager just did.&quot;
        </p>
        <h2>Write with us</h2>
        <p>
          Want to publish a post? Click <em>Write</em> in the top right. Drafts you
          create live in your browser only — no server, no signup, no tracking.
        </p>
        <blockquote>
          The Moon is not a destination. It is a mirror.
        </blockquote>
      </div>

      <div className="mt-10 flex items-center gap-4 text-moon-muted">
        <a href="#" className="inline-flex items-center gap-2 hover:text-moon-text">
          <Mail size={16} /> hello@moonlanding007.example
        </a>
        <a href="#" className="inline-flex items-center gap-2 hover:text-moon-text">
          <Github size={16} /> github
        </a>
      </div>
    </div>
  );
}
