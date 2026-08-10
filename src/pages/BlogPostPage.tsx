import { useParams, Link, Navigate } from "react-router-dom";
import { lazy, Suspense } from "react";
import { motion } from "framer-motion";
import { ArrowLeft } from "lucide-react";

const posts: Record<string, { title: string; date: string }> = {
  "typescript-tips": {
    title: "5 TypeScript Tips Every Developer Should Know",
    date: "2026-08-10",
  },
  "cloudflare-workers-ai": {
    title: "Building a Free AI Chatbot with Cloudflare Workers AI",
    date: "2026-08-09",
  },
};

const postComponents: Record<string, React.LazyExoticComponent<any>> = {
  "typescript-tips": lazy(() => import("../posts/typescript-tips.mdx")),
  "cloudflare-workers-ai": lazy(() => import("../posts/cloudflare-workers-ai.mdx")),
};

export function BlogPostPage() {
  const { slug } = useParams<{ slug: string }>();

  if (!slug || !posts[slug]) {
    return <Navigate to="/blog" replace />;
  }

  const meta = posts[slug];
  const PostContent = postComponents[slug];

  return (
    <div className="min-h-screen bg-background text-foreground">
      <div className="container mx-auto px-4 py-20 max-w-3xl">
        <Link
          to="/blog"
          className="inline-flex items-center gap-2 text-sm text-blue-400 hover:text-blue-300 mb-10 transition-colors"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Blog
        </Link>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <p className="text-sm text-muted-foreground mb-4">
            {new Date(meta.date).toLocaleDateString("en-GB", {
              day: "numeric",
              month: "long",
              year: "numeric",
            })}
          </p>

          <article className="prose prose-invert prose-blue max-w-none prose-code:text-blue-300 prose-pre:bg-gray-900 prose-pre:border prose-pre:border-white/10">
            <Suspense fallback={<div className="text-muted-foreground animate-pulse">Loading article...</div>}>
              <PostContent />
            </Suspense>
          </article>
        </motion.div>
      </div>
    </div>
  );
}
