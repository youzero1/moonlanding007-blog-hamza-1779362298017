import { Link } from 'react-router-dom';
import { Rocket } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="max-w-xl mx-auto px-6 py-24 text-center">
      <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-moon-accent/10 border border-moon-accent/30 text-moon-accent mb-6">
        <Rocket size={28} />
      </div>
      <h1 className="text-3xl font-bold mb-2">Lost in space</h1>
      <p className="text-moon-muted mb-6">
        We could not find that page. Maybe it is in another galaxy.
      </p>
      <Link
        to="/"
        className="inline-flex items-center gap-2 px-4 py-2 rounded-md bg-moon-accent text-black text-sm font-medium"
      >
        Take me home
      </Link>
    </div>
  );
}
