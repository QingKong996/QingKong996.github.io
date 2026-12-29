import type { MDXComponents } from "mdx/types";
import type { ReactNode } from "react";
import Link from "next/link";
import { CodeBlock } from "./code-block";

interface CalloutProps {
  type?: "info" | "tip" | "warning";
  title?: string;
  children: ReactNode;
}

export function Callout({ type = "info", title, children }: CalloutProps) {
  const styles = {
    info: {
      box: "border-l-2 border-border bg-surface/85",
      defaultTitle: "说明",
    },
    tip: {
      box: "border-l-2 border-foreground/50 bg-surface/85",
      defaultTitle: "提示",
    },
    warning: {
      box: "border-l-2 border-amber-600/70 bg-amber-500/5 dark:border-amber-400/60 dark:bg-amber-400/6",
      defaultTitle: "注意",
    },
  }[type];

  return (
    <aside className={`my-8 px-5 py-4 text-[15px] leading-relaxed ${styles.box}`}>
      <p className="font-medium text-foreground">
        {title ?? styles.defaultTitle}
      </p>
      <div className="mt-1.5 text-muted [&>p]:my-1.5">{children}</div>
    </aside>
  );
}

export function TechBadge({ children }: { children: ReactNode }) {
  return (
    <span className="inline-flex items-center font-mono text-sm text-muted">
      {children}
    </span>
  );
}

export function MetricGrid({ children }: { children: ReactNode }) {
  return (
    <div className="my-10 grid grid-cols-1 divide-y divide-border border-y border-border sm:grid-cols-3 sm:divide-x sm:divide-y-0">
      {children}
    </div>
  );
}

export function MetricCard({
  label,
  value,
  note,
}: {
  label: string;
  value: string;
  note?: string;
}) {
  return (
    <div className="py-5 sm:px-6 sm:first:pl-0 sm:last:pr-0">
      <p className="font-mono text-xs text-subtle">{label}</p>
      <p className="mt-2 font-mono text-xl font-medium tracking-tight text-foreground">
        {value}
      </p>
      {note ? <p className="mt-1.5 text-sm text-muted">{note}</p> : null}
    </div>
  );
}

export const mdxComponents: MDXComponents = {
  Callout,
  TechBadge,
  MetricGrid,
  MetricCard,
  h1: ({ children, ...props }) => (
    <h1
      className="mt-12 mb-5 scroll-mt-20 font-serif text-3xl font-semibold tracking-[-0.02em] text-foreground first:mt-0"
      {...props}
    >
      {children}
    </h1>
  ),
  h2: ({ children, ...props }) => (
    <h2
      className="mt-14 mb-4 scroll-mt-20 border-b border-border/70 pb-3 font-serif text-2xl font-semibold tracking-[-0.015em] text-foreground sm:text-[26px]"
      {...props}
    >
      {children}
    </h2>
  ),
  h3: ({ children, ...props }) => (
    <h3
      className="mt-10 mb-3 scroll-mt-20 font-serif text-xl font-semibold tracking-[-0.01em] text-foreground"
      {...props}
    >
      {children}
    </h3>
  ),
  h4: ({ children, ...props }) => (
    <h4
      className="mt-8 mb-2.5 scroll-mt-20 font-serif text-base font-semibold text-foreground"
      {...props}
    >
      {children}
    </h4>
  ),
  p: ({ children, ...props }) => (
    <p className="my-5 text-[17px] leading-[1.85] text-foreground/85" {...props}>
      {children}
    </p>
  ),
  a: ({ href = "", children, ...props }) => {
    const isExternal = href.startsWith("http://") || href.startsWith("https://");
    const className =
      "text-foreground underline decoration-border underline-offset-4 transition-colors hover:decoration-foreground";

    if (isExternal) {
      return (
        <a href={href} target="_blank" rel="noopener noreferrer" className={className} {...props}>
          {children}
        </a>
      );
    }

    if (href.startsWith("/")) {
      return (
        <Link href={href} className={className} {...props}>
          {children}
        </Link>
      );
    }

    return (
      <a href={href} className={className} {...props}>
        {children}
      </a>
    );
  },
  ul: ({ children, ...props }) => (
    <ul
      className="my-5 list-disc space-y-2.5 pl-6 text-[17px] text-foreground/85 marker:text-subtle"
      {...props}
    >
      {children}
    </ul>
  ),
  ol: ({ children, ...props }) => (
    <ol
      className="my-5 list-decimal space-y-2.5 pl-6 text-[17px] text-foreground/85 marker:text-subtle"
      {...props}
    >
      {children}
    </ol>
  ),
  li: ({ children, ...props }) => (
    <li className="leading-[1.8]" {...props}>
      {children}
    </li>
  ),
  blockquote: ({ children, ...props }) => (
    <blockquote
      className="my-8 border-l-2 border-border pl-5 text-muted"
      {...props}
    >
      {children}
    </blockquote>
  ),
  hr: (props) => <hr className="my-10 border-border" {...props} />,
  table: ({ children, ...props }) => (
    <div className="my-8 overflow-x-auto border-y border-border">
      <table className="w-full min-w-[32rem] border-collapse text-left text-[15px] sm:min-w-0" {...props}>
        {children}
      </table>
    </div>
  ),
  thead: ({ children, ...props }) => (
    <thead className="border-b border-border text-foreground" {...props}>
      {children}
    </thead>
  ),
  tr: ({ children, ...props }) => (
    <tr className="border-b border-border/60 last:border-b-0" {...props}>
      {children}
    </tr>
  ),
  th: ({ children, ...props }) => (
    <th className="px-3 py-2.5 font-medium first:whitespace-nowrap sm:px-4 sm:py-3" {...props}>
      {children}
    </th>
  ),
  td: ({ children, ...props }) => (
    <td className="px-3 py-2.5 text-muted first:whitespace-nowrap sm:px-4 sm:py-3" {...props}>
      {children}
    </td>
  ),
  pre: CodeBlock,
  code: ({ children, className, ...props }) => {
    const isCodeBlock = Boolean(className) || "data-language" in props || "data-theme" in props;
    if (isCodeBlock) {
      return (
        <code className={className} {...props}>
          {children}
        </code>
      );
    }
    return (
      <code
        className="rounded bg-surface px-1.5 py-0.5 font-mono text-[0.875em] text-foreground"
        {...props}
      >
        {children}
      </code>
    );
  },
  img: ({ alt = "", ...props }) => (
    // eslint-disable-next-line @next/next/no-img-element
    <img alt={alt} className="my-8 rounded-lg" {...props} />
  ),
};
