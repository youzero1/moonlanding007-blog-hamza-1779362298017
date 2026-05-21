import { Github, Twitter, Mail } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="border-t border-moon-border mt-16">
      <div className="max-w-6xl mx-auto px-6 py-8 flex flex-col sm:flex-row items-center justify-between gap-4">
        <p className="text-sm text-moon-muted">
          © {new Date().getFullYear()} moonlanding007 — words from the quiet side.
        </p>
        <div className="flex items-center gap-3 text-moon-muted">
          <a href="#" aria-label="GitHub" className="hover:text-moon-text transition">
            <Github size={18} />
          </a>
          <a href="#" aria-label="Twitter" className="hover:text-moon-text transition">
            <Twitter size={18} />
          </a>
          <a href="#" aria-label="Email" className="hover:text-moon-text transition">
            <Mail size={18} />
          </a>
        </div>
      </div>
    </footer>
  );
}
