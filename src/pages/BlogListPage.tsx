import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowLeft, Calendar, Tag } from "lucide-react";

// Static blog metadata — add a new entry here whenever you add a new .mdx file
const posts = [
  {
    slug: "typescript-tips",
    title: "5 TypeScript Tips Every Developer Should Know",
    date: "2026-08-10",
    tags: ["TypeScript", "Tips", "Frontend"],
    excerpt:
      "Level up your TypeScript skills with these five practical tips that will make your code safer, more readable, and more maintainable.",
  },
  {
    slug: "cloudflare-workers-ai",
    title: "Building a Free AI Chatbot with Cloudflare Workers AI",
    date: "2026-08-09",
    tags: ["Cloudflare", "AI", "TypeScript", "Full-Stack"],
    excerpt:
      "How I built a TypeScript-expert AI chatbot that runs entirely on the Cloudflare free tier — no OpenAI bills, no infrastructure management.",
  },
];

export function BlogListPage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <div className="container mx-auto px-4 py-20 max-w-3xl">
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-sm text-blue-400 hover:text-blue-300 mb-10 transition-colors"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Portfolio
        </Link>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <h1 className="text-4xl font-bold mb-2">Blog</h1>
          <div className="w-16 h-1 bg-blue-500 mb-4"></div>
          <p className="text-muted-foreground mb-12">
            Thoughts on TypeScript, full-stack development, and the modern web.
          </p>

          <div className="flex flex-col gap-6">
            {posts.map((post, i) => (
              <motion.div
                key={post.slug}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
              >
                <Link
                  to={`/blog/${post.slug}`}
                  className="block group p-6 rounded-xl border border-white/10 bg-white/5 hover:border-blue-500/50 hover:bg-blue-500/5 transition-all duration-200"
                >
                  <div className="flex items-center gap-2 text-xs text-muted-foreground mb-3">
                    <Calendar className="h-3.5 w-3.5" />
                    <span>{new Date(post.date).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" })}</span>
                  </div>
                  <h2 className="text-xl font-semibold text-white group-hover:text-blue-400 transition-colors mb-2">
                    {post.title}
                  </h2>
                  <p className="text-muted-foreground text-sm leading-relaxed mb-4">
                    {post.excerpt}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {post.tags.map((tag) => (
                      <span
                        key={tag}
                        className="inline-flex items-center gap-1 px-2 py-0.5 bg-blue-500/10 text-blue-400 border border-blue-500/20 rounded text-xs"
                      >
                        <Tag className="h-2.5 w-2.5" />
                        {tag}
                      </span>
                    ))}
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
