"use client"

import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "../../lib/utils"
import { CheckIcon, CopyIcon, WrapText, Download } from "lucide-react"

import { Button } from "./button"
import { useHighlightedCode } from "../../hooks/use-highlighted-code"

const codeBlockVariants = cva(
  "group/code-block relative flex w-full min-w-0 flex-col overflow-hidden rounded-xl text-sm border shadow-sm transition-colors",
  {
    variants: {
      variant: {
        default:
          "bg-[#F5F5F5] dark:bg-[#121212] border-[#121212]/12 dark:border-[#F5F5F5]/14 text-[#121212] dark:text-[#F5F5F5]",
        destructive:
          "bg-[#121212]/5 text-[#121212] border-[#121212]/20 dark:bg-[#F5F5F5]/5 dark:text-[#F5F5F5] dark:border-[#F5F5F5]/20",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
)

function CodeBlock({
  className,
  variant = "default",
  size = "default",
  ...props
}: React.ComponentProps<"div"> &
  VariantProps<typeof codeBlockVariants> & { size?: "default" | "sm" }) {
  return (
    <div
      data-slot="code-block"
      data-variant={variant}
      data-size={size}
      className={cn(codeBlockVariants({ variant }), className)}
      {...props}
    />
  )
}

function CodeBlockHeader({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="code-block-header"
      className={cn(
        "flex min-w-0 shrink-0 items-center justify-between gap-2 border-b border-[#121212]/10 dark:border-[#F5F5F5]/12 bg-[#121212]/[0.03] dark:bg-[#F5F5F5]/[0.04] px-4 py-2 text-[#121212]/60 dark:text-[#F5F5F5]/60 group-data-[size=sm]/code-block:px-3 group-data-[size=sm]/code-block:py-1.5",
        className
      )}
      {...props}
    />
  )
}

function CodeBlockTitle({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="code-block-title"
      className={cn(
        "flex items-center gap-2 min-w-0 truncate font-mono text-xs md:text-sm font-medium text-[#121212] dark:text-[#F5F5F5] [&_svg]:size-4 [&_svg]:text-[#121212]/60 dark:[&_svg]:text-[#F5F5F5]/60",
        className
      )}
      {...props}
    />
  )
}

function CodeBlockActions({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="code-block-actions"
      className={cn("flex shrink-0 items-center gap-1", className)}
      {...props}
    />
  )
}

function CodeBlockCopyButton({
  value,
  variant = "ghost",
  size = "icon-xs",
  className,
  onClick,
  ...props
}: React.ComponentProps<typeof Button> & { value: string }) {
  const [copied, setCopied] = React.useState(false)

  React.useEffect(() => {
    if (!copied) return
    const timeout = setTimeout(() => setCopied(false), 2000)
    return () => clearTimeout(timeout)
  }, [copied])

  return (
    <>
      <Button
        data-slot="code-block-copy-button"
        data-copied={copied || undefined}
        variant={variant}
        size={size}
        aria-label={copied ? "Copied" : "Copy code"}
        title={copied ? "Copied" : "Copy code"}
        className={cn(
          "hover:bg-[#121212]/10 dark:hover:bg-[#F5F5F5]/10 text-[#121212]/60 dark:text-[#F5F5F5]/60 hover:text-[#121212] dark:hover:text-[#F5F5F5]",
          className
        )}
        onClick={(event) => {
          onClick?.(event)
          navigator.clipboard
            .writeText(value)
            .then(() => setCopied(true))
            .catch(() => {})
        }}
        {...props}
      >
        {copied ? (
          <CheckIcon className="size-3.5 text-[#121212] dark:text-[#F5F5F5]" />
        ) : (
          <CopyIcon className="size-3.5" />
        )}
      </Button>
      <span aria-live="polite" className="sr-only">
        {copied ? "Copied" : ""}
      </span>
    </>
  )
}

function CodeBlockContent({
  className,
  children,
  style,
  wrap = false,
  lineNumbers = false,
  startLine = 1,
  ...props
}: React.ComponentProps<"pre"> & {
  wrap?: boolean
  lineNumbers?: boolean
  startLine?: number
}) {
  return (
    <pre
      data-slot="code-block-content"
      data-wrap={wrap || undefined}
      data-numbered={lineNumbers || undefined}
      dir="ltr"
      tabIndex={0}
      style={{ counterReset: `line ${startLine - 1}`, ...style }}
      className={cn(
        "min-h-0 min-w-0 overflow-x-auto px-2 py-3 text-start font-mono text-xs md:text-sm leading-relaxed outline-none scrollbar-thin bg-transparent",
        wrap ? "whitespace-pre-wrap break-words" : "whitespace-pre",
        className
      )}
      {...props}
    >
      <code
        data-slot="code-block-code"
        className="block min-w-max w-full content-start"
      >
        {lineNumbers && typeof children === "string"
          ? children
              .replace(/\n$/, "")
              .split("\n")
              .map((line, index) => (
                <CodeBlockLine key={index}>{line}</CodeBlockLine>
              ))
          : children}
      </code>
    </pre>
  )
}

const codeBlockLineVariants = cva(
  "relative block w-full min-h-[1.5rem] px-3 py-0.5 font-mono text-xs md:text-sm leading-relaxed transition-colors",
  {
    variants: {
      variant: {
        default: "",
        added: "bg-[#121212]/5 text-[#121212] dark:bg-[#F5F5F5]/10 dark:text-[#F5F5F5]",
        removed: "bg-[#121212]/5 text-[#121212]/60 dark:bg-[#F5F5F5]/5 dark:text-[#F5F5F5]/60",
        highlighted: "bg-[#121212]/[0.05] dark:bg-[#F5F5F5]/[0.08] font-medium",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
)

function CodeBlockLine({
  className,
  variant = "default",
  children,
  ...props
}: React.ComponentProps<"span"> & VariantProps<typeof codeBlockLineVariants>) {
  const empty =
    children === undefined ||
    children === null ||
    children === "" ||
    (Array.isArray(children) && children.length === 0)

  return (
    <span
      data-slot="code-block-line"
      data-variant={variant}
      className={cn(codeBlockLineVariants({ variant }), className)}
      {...props}
    >
      <span data-slot="code-block-line-content" className="min-w-0">
        {empty ? "\n" : children}
      </span>
    </span>
  )
}

function CodeBlockFooter({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="code-block-footer"
      className={cn(
        "flex min-w-0 shrink-0 items-center justify-between gap-2 border-t border-[#121212]/10 dark:border-[#F5F5F5]/12 px-4 py-2 text-xs text-[#121212]/60 dark:text-[#F5F5F5]/60 bg-[#121212]/[0.02] dark:bg-[#F5F5F5]/[0.03]",
        className
      )}
      {...props}
    />
  )
}

/**
 * High-level syntax-highlighted code block supporting light & dark modes, line numbers,
 * line wrapping, line highlighting, and file download.
 */
function HighlightedCodeBlock({
  code,
  language = "tsx",
  filename,
  icon,
  lineNumbers = true,
  highlightLine,
  footerLeft,
  footerRight,
  className,
}: {
  code: string
  language?: string
  filename?: string
  icon?: React.ReactNode
  lineNumbers?: boolean
  highlightLine?: number
  footerLeft?: React.ReactNode
  footerRight?: React.ReactNode
  className?: string
}) {
  const [wrap, setWrap] = React.useState(false)
  const [shouldHighlight, setShouldHighlight] = React.useState(false)
  const containerRef = React.useRef<HTMLDivElement>(null)

  React.useEffect(() => {
    const el = containerRef.current
    if (!el || shouldHighlight) return
    if (typeof IntersectionObserver === "undefined") {
      setShouldHighlight(true)
      return
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setShouldHighlight(true)
          observer.disconnect()
        }
      },
      { rootMargin: "250px" }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [shouldHighlight])

  const lines = useHighlightedCode(code, language, shouldHighlight)

  const handleDownload = () => {
    const blob = new Blob([code], { type: "text/plain;charset=utf-8" })
    const url = URL.createObjectURL(blob)
    const link = document.createElement("a")
    link.href = url
    link.download = filename?.split("/").pop() || "snippet.txt"
    link.click()
    URL.revokeObjectURL(url)
  }

  return (
    <div ref={containerRef}>
      <CodeBlock className={className}>
      {filename && (
        <CodeBlockHeader>
          <CodeBlockTitle>
            {icon}
            <span>{filename}</span>
          </CodeBlockTitle>
          <CodeBlockActions>
            <Button
              variant="ghost"
              size="icon-xs"
              aria-label="Wrap lines"
              title="Toggle line wrapping"
              onClick={() => setWrap(!wrap)}
              className={wrap ? "text-[#121212] dark:text-[#F5F5F5] bg-[#121212]/10 dark:bg-[#F5F5F5]/10" : ""}
            >
              <WrapText className="size-3.5" />
            </Button>
            <Button
              variant="ghost"
              size="icon-xs"
              aria-label="Download snippet"
              title="Download snippet"
              onClick={handleDownload}
            >
              <Download className="size-3.5" />
            </Button>
            <CodeBlockCopyButton value={code} />
          </CodeBlockActions>
        </CodeBlockHeader>
      )}

      <CodeBlockContent lineNumbers={lineNumbers} wrap={wrap}>
        {lines.map((lineTokens, index) => (
          <CodeBlockLine
            key={index}
            variant={highlightLine !== undefined && index === highlightLine ? "highlighted" : "default"}
          >
            {lineTokens}
          </CodeBlockLine>
        ))}
      </CodeBlockContent>

      {(footerLeft || footerRight) && (
        <CodeBlockFooter>
          <div>{footerLeft}</div>
          <div>{footerRight}</div>
        </CodeBlockFooter>
      )}
      </CodeBlock>
    </div>
  )
}

export {
  CodeBlock,
  CodeBlockHeader,
  CodeBlockTitle,
  CodeBlockActions,
  CodeBlockCopyButton,
  CodeBlockContent,
  CodeBlockLine,
  CodeBlockFooter,
  HighlightedCodeBlock,
}
