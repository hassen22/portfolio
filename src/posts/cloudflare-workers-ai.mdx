---
title: "Building a Free AI Chatbot with Cloudflare Workers AI"
date: "2026-08-09"
tags: ["Cloudflare", "AI", "TypeScript", "Full-Stack"]
excerpt: "How I built a TypeScript-expert AI chatbot that runs entirely on the Cloudflare free tier — no OpenAI bills, no infrastructure management."
slug: "cloudflare-workers-ai"
---

# Building a Free AI Chatbot with Cloudflare Workers AI

AI-powered applications are everywhere, but most of them come with a big catch: expensive API bills. In this post, I'll show you how I built a **fully functional AI chatbot** powered by Meta's Llama 3.1 model — deployed to a global edge network — for **completely free**.

## The Stack

- **Frontend**: Vite + React (deployed to Cloudflare Pages)
- **Backend**: Cloudflare Workers (serverless functions at the edge)
- **Model**: `@cf/meta/llama-3.1-8b-instruct-fp8` via Cloudflare Workers AI

## Why Cloudflare Workers AI?

Cloudflare's free tier gives you **10,000 AI "neurons" per day** — enough to run hundreds of real LLM requests. Unlike OpenAI, **Cloudflare will never charge you automatically**. If you hit the daily limit, the API simply returns an error until the next day.

## Building the Worker

The backend is a tiny serverless function. I injected a **system prompt** to give the AI a specific persona:

```typescript
// worker/src/index.ts
export interface Env {
  AI: any;
}

const SYSTEM_PROMPT = `You are a Senior TypeScript Expert and Frontend Engineering Mentor.
You provide clear, concise, and highly accurate answers regarding TypeScript, React, and modern web development.
Always explain the "why" behind your code. Use markdown for code blocks.`;

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const { messages } = await request.json();

    const stream = await env.AI.run('@cf/meta/llama-3.1-8b-instruct-fp8', {
      messages: [{ role: 'system', content: SYSTEM_PROMPT }, ...messages],
      stream: true,
    });

    return new Response(stream, {
      headers: { 'Content-Type': 'text/event-stream', 'Access-Control-Allow-Origin': '*' },
    });
  },
};
```

## The Streaming Parser on the Frontend

Cloudflare AI streams responses as **Server-Sent Events (SSE)**. The key is to buffer chunks properly, since a single "word" might arrive split across multiple network packets:

```typescript
const reader = response.body.getReader();
const decoder = new TextDecoder();
let buffer = '';

while (true) {
  const { done, value } = await reader.read();
  if (done) break;

  buffer += decoder.decode(value, { stream: true });
  const lines = buffer.split('\n');
  buffer = lines.pop() || ''; // Keep incomplete last line in buffer

  for (const line of lines) {
    if (line.trim().startsWith('data: ') && line.trim() !== 'data: [DONE]') {
      const data = JSON.parse(line.trim().slice(6));
      if (data.response) {
        assistantContent += data.response;
        setMessages(/* update last message */);
      }
    }
  }
}
```

## Deploying in One Command

```bash
# Deploy the worker
cd worker && npx wrangler deploy

# Deploy the frontend
cd frontend && npm run build && npx wrangler pages deploy dist --project-name ai-chat
```

That's all it takes to have a globally distributed AI chatbot! No servers to manage, no surprise bills, and response times under 200ms from anywhere in the world.
