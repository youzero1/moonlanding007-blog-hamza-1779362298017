import clsx from 'clsx';

type TagFilterProps = {
  tags: string[];
  active: string | null;
  onChange: (tag: string | null) => void;
};

export default function TagFilter({ tags, active, onChange }: TagFilterProps) {
  return (
    <div className="flex flex-wrap gap-2">
      <button
        onClick={() => onChange(null)}
        className={clsx(
          'px-3 py-1.5 rounded-full text-xs uppercase tracking-wide border transition',
          active === null
            ? 'bg-moon-accent text-black border-moon-accent'
            : 'bg-moon-surface text-moon-muted border-moon-border hover:text-moon-text'
        )}
      >
        All
      </button>
      {tags.map((tag) => (
        <button
          key={tag}
          onClick={() => onChange(tag)}
          className={clsx(
            'px-3 py-1.5 rounded-full text-xs uppercase tracking-wide border transition',
            active === tag
              ? 'bg-moon-accent text-black border-moon-accent'
              : 'bg-moon-surface text-moon-muted border-moon-border hover:text-moon-text'
          )}
        >
          {tag}
        </button>
      ))}
    </div>
  );
}
