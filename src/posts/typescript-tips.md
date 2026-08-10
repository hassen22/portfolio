---
title: "5 TypeScript Tips Every Developer Should Know"
date: "2026-08-10"
tags: ["TypeScript", "Tips", "Frontend"]
excerpt: "Level up your TypeScript skills with these five practical tips that will make your code safer, more readable, and more maintainable."
slug: "typescript-tips"
---

# 5 TypeScript Tips Every Developer Should Know

TypeScript has become the de-facto standard for large-scale JavaScript development. But beyond just adding types, TypeScript has a lot of powerful features that many developers overlook. Here are five tips to take your TS skills to the next level.

## 1. Use `satisfies` Instead of Type Assertions

The `satisfies` operator (added in TS 4.9) lets you validate that a value matches a type **without** widening it. This is much safer than using `as`.

```typescript
type Color = "red" | "green" | "blue";
type Palette = Record<string, Color>;

// ❌ Bad: `as` silences errors but loses type info
const palette = { primary: "red", secondary: "purple" } as Palette;

// ✅ Good: `satisfies` validates AND preserves literal types
const palette = {
  primary: "red",
  secondary: "green",
} satisfies Palette;

// palette.primary is still narrowed to "red", not just string!
```

## 2. Discriminated Unions for Type-Safe State

Instead of using optional fields everywhere, model your UI state with discriminated unions. This forces you to handle every state explicitly and eliminates a whole class of runtime errors.

```typescript
// ❌ Bad: unclear which fields are populated in which state
type RequestState = {
  isLoading: boolean;
  data?: User[];
  error?: string;
};

// ✅ Good: each state is crystal clear
type RequestState =
  | { status: "idle" }
  | { status: "loading" }
  | { status: "success"; data: User[] }
  | { status: "error"; message: string };

function render(state: RequestState) {
  switch (state.status) {
    case "loading": return <Spinner />;
    case "success": return <UserList data={state.data} />; // data is guaranteed here
    case "error":   return <Error msg={state.message} />;
  }
}
```

## 3. Template Literal Types for String Patterns

TypeScript's template literal types let you create powerful string type unions programmatically.

```typescript
type Direction = "top" | "right" | "bottom" | "left";
type PaddingKey = `padding-${Direction}`;
// Result: "padding-top" | "padding-right" | "padding-bottom" | "padding-left"

type EventName = "click" | "focus" | "blur";
type Handler = `on${Capitalize<EventName>}`;
// Result: "onClick" | "onFocus" | "onBlur"
```

## 4. The `infer` Keyword for Advanced Type Utilities

Use `infer` inside conditional types to extract types from other types. This is the basis for many of TypeScript's built-in utility types.

```typescript
// Extract the resolved type of a Promise
type Awaited<T> = T extends Promise<infer R> ? R : T;

// Extract the return type of any function
type ReturnType<T extends (...args: any) => any> =
  T extends (...args: any) => infer R ? R : never;

async function fetchUser(): Promise<{ id: number; name: string }> { /* ... */ }

type User = Awaited<ReturnType<typeof fetchUser>>;
// User = { id: number; name: string }
```

## 5. `const` Assertions for Immutable Tuples

When you need a fixed-length array with literal types (like function arguments), use `as const`.

```typescript
const ROUTES = ["home", "about", "projects", "blog"] as const;
type Route = typeof ROUTES[number]; // "home" | "about" | "projects" | "blog"

// Great for React hooks that return tuples:
function useToggle(initial: boolean) {
  const [value, setValue] = useState(initial);
  return [value, setValue] as const;
  //     ↑ Without `as const`, TypeScript infers (boolean | Dispatch<...>)[]
  //       With `as const`, it correctly infers [boolean, Dispatch<SetStateAction<boolean>>]
}
```

---

That's it! These five patterns — `satisfies`, discriminated unions, template literal types, `infer`, and `as const` — cover a huge percentage of real-world TypeScript scenarios. Try integrating them into your next project!
