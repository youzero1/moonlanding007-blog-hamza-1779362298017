export type Post = {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  author: string;
  date: string; // ISO
  tags: string[];
  cover: string;
  readingMinutes: number;
};
