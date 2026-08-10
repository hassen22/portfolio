import { useParams, Link, Navigate } from "react-router-dom";
import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowLeft, Calendar, Tag, Copy, Check } from "lucide-react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

// Raw posts imports via Vite's ?raw import
import tsTipsRaw from "../posts/typescript-tips.md?raw";
import cfAiRaw from "../posts/cloudflare-workers-ai.md?raw";

const rawPostsMap: Record<string, any> = {
  "typescript-tips": tsTipsRaw,
  "cloudflare-workers-ai": cfAiRaw,
};

function parseFrontmatter(rawInput: any) {
  const raw = typeof rawInput === "object" && rawInput?.default ? rawInput.default : String(rawInput || "");
  const frontmatterRegex = /^---\r?\n([\s\S]*?)\r?\n---\r?\n([\s\S]*)$/;
  const match = raw.match(frontmatterRegex);

  if (!match) {
    return { frontmatter: {} as Record<string, any>, content: raw };
  }

  const yamlBlock = match[1];
  const content = match[2];

  const frontmatter: Record<string, any> = {};
  yamlBlock.split("\n").forEach((line) => {
    const colonIdx = line.indexOf(":");
    if (colonIdx !== -1) {
      const key = line.slice(0, colonIdx).trim();
      const val = line.slice(colonIdx + 1).trim().replace(/^["']|["']$/g, "");
      if (val.startsWith("[") && val.endsWith("]")) {
        frontmatter[key] = val
          .slice(1, -1)
          .split(",")
          .map((s) => s.trim().replace(/^["']|["']$/g, ""));
      } else {
        frontmatter[key] = val;
      }
    }
  });

  return { frontmatter, content };
}

function CopyButton({ text }: { text: string }) {
  const [copied, setCopied] = useState(false);
  const handleCopy = () => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };
  return (
    <button
      onClick={handleCopy}
      className="flex items-center gap-1.5 px-2.5 py-1 rounded bg-slate-800 hover:bg-slate-700 text-xs font-medium text-slate-300 transition-colors border border-slate-700"
    >
      {copied ? <Check className="h-3.5 w-3.5 text-emerald-400" /> : <Copy className="h-3.5 w-3.5 text-slate-400" />}
      <span>{copied ? "Copied!" : "Copy code"}</span>
    </button>
  );
}

export function BlogPostPage() {
  const { slug } = useParams<{ slug: string }>();

  if (!slug || !rawPostsMap[slug]) {
    return <Navigate to="/blog" replace />;
  }

  const { frontmatter, content } = parseFrontmatter(rawPostsMap[slug]);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 py-16">
      <div className="container mx-auto px-4 max-w-3xl">
        <Link
          to="/blog"
          className="inline-flex items-center gap-2 text-sm font-medium text-blue-400 hover:text-blue-300 mb-10 transition-colors"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Articles
        </Link>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          {/* Article Header */}
          <div className="mb-10 border-b border-slate-800 pb-8">
            <div className="flex items-center gap-2 text-xs font-semibold text-blue-400 mb-3">
              <Calendar className="h-3.5 w-3.5" />
              <span>
                {frontmatter.date
                  ? new Date(frontmatter.date).toLocaleDateString("en-GB", {
                      day: "numeric",
                      month: "long",
                      year: "numeric",
                    })
                  : ""}
              </span>
            </div>

            <h1 className="text-3xl sm:text-5xl font-extrabold text-white leading-tight mb-4">
              {frontmatter.title}
            </h1>

            {frontmatter.excerpt && (
              <p className="text-slate-400 text-lg leading-relaxed mb-6">
                {frontmatter.excerpt}
              </p>
            )}

            {frontmatter.tags && (
              <div className="flex flex-wrap gap-2">
                {frontmatter.tags.map((tag: string) => (
                  <span
                    key={tag}
                    className="inline-flex items-center gap-1 px-3 py-1 bg-blue-500/10 text-blue-300 border border-blue-500/20 rounded-full text-xs font-medium"
                  >
                    <Tag className="h-3 w-3" />
                    {tag}
                  </span>
                ))}
              </div>
            )}
          </div>

          {/* Formatted Markdown Content */}
          <article className="markdown-body space-y-6">
            <ReactMarkdown
              remarkPlugins={[remarkGfm]}
              components={{
                h1: ({ children }) => (
                  <h1 className="text-3xl font-extrabold text-white mt-10 mb-4 pb-2 border-b border-slate-800">
                    {children}
                  </h1>
                ),
                h2: ({ children }) => (
                  <h2 className="text-2xl font-bold text-white mt-8 mb-4 flex items-center gap-2">
                    <span className="text-blue-500">#</span> {children}
                  </h2>
                ),
                h3: ({ children }) => (
                  <h3 className="text-xl font-semibold text-slate-100 mt-6 mb-3">
                    {children}
                  </h3>
                ),
                p: ({ children }) => (
                  <p className="text-slate-300 text-base leading-relaxed my-4">
                    {children}
                  </p>
                ),
                strong: ({ children }) => (
                  <strong className="font-bold text-white">{children}</strong>
                ),
                ul: ({ children }) => (
                  <ul className="list-disc list-inside space-y-2 text-slate-300 my-4 pl-2">
                    {children}
                  </ul>
                ),
                ol: ({ children }) => (
                  <ol className="list-decimal list-inside space-y-2 text-slate-300 my-4 pl-2">
                    {children}
                  </ol>
                ),
                li: ({ children }) => (
                  <li className="leading-relaxed text-slate-300">{children}</li>
                ),
                blockquote: ({ children }) => (
                  <blockquote className="border-l-4 border-blue-500 bg-blue-950/40 p-4 rounded-r-lg my-6 text-blue-200 italic border-slate-800">
                    {children}
                  </blockquote>
                ),
                a: ({ href, children }) => (
                  <a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-blue-400 hover:text-blue-300 underline underline-offset-4 font-medium transition-colors"
                  >
                    {children}
                  </a>
                ),
                hr: () => <hr className="my-8 border-slate-800" />,
                code({ className, children, ...props }) {
                  const match = /language-(\w+)/.exec(className || "");
                  const isInline = !match && !String(children).includes("\n");
                  const codeString = String(children).replace(/\n$/, "");

                  if (isInline) {
                    return (
                      <code
                        className="px-1.5 py-0.5 rounded bg-slate-800/90 text-blue-300 font-mono text-sm border border-slate-700/60"
                        {...props}
                      >
                        {children}
                      </code>
                    );
                  }

                  return (
                    <div className="relative my-6 rounded-xl overflow-hidden border border-slate-800 bg-slate-950 shadow-2xl">
                      <div className="flex items-center justify-between px-4 py-2.5 bg-slate-900/90 border-b border-slate-800 text-xs font-mono text-slate-400">
                        <span>{match ? match[1].toUpperCase() : "CODE"}</span>
                        <CopyButton text={codeString} />
                      </div>
                      <pre className="p-4 overflow-x-auto text-sm font-mono text-slate-200 leading-relaxed bg-slate-950/80">
                        <code>{children}</code>
                      </pre>
                    </div>
                  );
                },
              }}
            >
              {content}
            </ReactMarkdown>
          </article>
        </motion.div>
      </div>
    </div>
  );
}
