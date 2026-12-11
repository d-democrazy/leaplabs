import { useMemo } from "react";
import ReactMarkdown from "react-markdown";

function ArticleMarkdown({ content, blockquoteClass }) {
  const markdownComponents = useMemo(
    () => ({
      h1: ({ children }) => (
        <h1 className="mt-2 mb-5 font-sans text-2xl sm:text-3xl font-black tracking-tight text-black">
          {children}
        </h1>
      ),
      h2: ({ children }) => (
        <h2 className="mt-8 mb-3 font-sans text-xl sm:text-2xl font-extrabold tracking-tight text-black">
          {children}
        </h2>
      ),
      h3: ({ children }) => (
        <h3 className="mt-6 mb-2 font-sans text-lg sm:text-xl font-bold text-black">
          {children}
        </h3>
      ),
      p: ({ children }) => (
        <p className="mb-4 font-sans text-base sm:text-lg leading-relaxed text-black/85">
          {children}
        </p>
      ),
      ul: ({ children }) => (
        <ul className="mb-5 list-disc space-y-2 pl-6 font-sans text-base sm:text-lg leading-relaxed text-black/85">
          {children}
        </ul>
      ),
      ol: ({ children }) => (
        <ol className="mb-5 list-decimal space-y-2 pl-6 font-sans text-base sm:text-lg leading-relaxed text-black/85">
          {children}
        </ol>
      ),
      li: ({ children }) => <li className="pl-1">{children}</li>,
      blockquote: ({ children }) => (
        <blockquote
          className={`my-5 px-4 py-3 font-sans italic text-black/90 ${blockquoteClass}`}
        >
          {children}
        </blockquote>
      ),
      strong: ({ children }) => (
        <strong className="font-bold text-black">{children}</strong>
      ),
    }),
    [blockquoteClass],
  );

  return (
    <ReactMarkdown components={markdownComponents}>{content}</ReactMarkdown>
  );
}

export default ArticleMarkdown;
