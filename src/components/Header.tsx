import { Link, NavLink } from 'react-router-dom';
import { Rocket, PenSquare } from 'lucide-react';
import clsx from 'clsx';

export default function Header() {
  return (
    <header className="border-b border-moon-border bg-moon-bg/80 backdrop-blur sticky top-0 z-30">
      <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2 group">
          <span className="w-9 h-9 rounded-full bg-moon-accent/10 border border-moon-accent/40 flex items-center justify-center text-moon-accent group-hover:bg-moon-accent/20 transition">
            <Rocket size={18} />
          </span>
          <span className="font-semibold tracking-tight text-lg">
            moonlanding<span className="text-moon-accent">007</span>
          </span>
        </Link>

        <nav className="flex items-center gap-1">
          {[
            { to: '/', label: 'Home', end: true },
            { to: '/about', label: 'About' },
          ].map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              className={({ isActive }) =>
                clsx(
                  'px-3 py-2 rounded-md text-sm transition',
                  isActive
                    ? 'text-moon-accent bg-moon-accent/10'
                    : 'text-moon-muted hover:text-moon-text hover:bg-moon-surface'
                )
              }
            >
              {item.label}
            </NavLink>
          ))}

          <Link
            to="/new"
            className="ml-2 inline-flex items-center gap-1.5 px-3 py-2 rounded-md text-sm font-medium bg-moon-accent text-black hover:brightness-110 transition"
          >
            <PenSquare size={16} />
            Write
          </Link>
        </nav>
      </div>
    </header>
  );
}
