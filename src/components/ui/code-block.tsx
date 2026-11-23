import * as React from "react";
import { Check, Copy } from "lucide-react";
import { cn } from "../../lib/utils";

interface CodeBlockProps extends React.HTMLAttributes<HTMLDivElement> {
  children?: React.ReactNode;
}

const CodeBlock = React.forwardRef<HTMLDivElement, CodeBlockProps>(
  ({ className, children, ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={cn(
          "relative w-full rounded-2xl border border-neutral-200/90 dark:border-neutral-800 bg-[#0d0e12] text-neutral-200 overflow-hidden font-mono text-xs shadow-sm",
          className
        )}
        {...props}
      >
        {children}
      </div>
    );
  }
);
CodeBlock.displayName = "CodeBlock";

interface CodeBlockHeaderProps extends React.HTMLAttributes<HTMLDivElement> {
  children?: React.ReactNode;
}

const CodeBlockHeader = React.forwardRef<HTMLDivElement, CodeBlockHeaderProps>(
  ({ className, children, ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={cn(
          "flex items-center justify-between px-4 py-2.5 border-b border-white/[0.08] bg-white/[0.03] text-neutral-400 select-none",
          className
        )}
        {...props}
      >
        {children}
      </div>
    );
  }
);
CodeBlockHeader.displayName = "CodeBlockHeader";

interface CodeBlockTitleProps extends React.HTMLAttributes<HTMLDivElement> {
  children?: React.ReactNode;
}

const CodeBlockTitle = React.forwardRef<HTMLDivElement, CodeBlockTitleProps>(
  ({ className, children, ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={cn("flex items-center gap-2 text-[11px] font-mono text-neutral-300 font-medium", className)}
        {...props}
      >
        {children}
      </div>
    );
  }
);
CodeBlockTitle.displayName = "CodeBlockTitle";

interface CodeBlockActionsProps extends React.HTMLAttributes<HTMLDivElement> {
  children?: React.ReactNode;
}

const CodeBlockActions = React.forwardRef<HTMLDivElement, CodeBlockActionsProps>(
  ({ className, children, ...props }, ref) => {
    return (
      <div ref={ref} className={cn("flex items-center gap-2", className)} {...props}>
        {children}
      </div>
    );
  }
);
CodeBlockActions.displayName = "CodeBlockActions";

interface CodeBlockCopyButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  value: string;
  onCopy?: () => void;
}

const CodeBlockCopyButton = React.forwardRef<HTMLButtonElement, CodeBlockCopyButtonProps>(
  ({ className, value, onCopy, ...props }, ref) => {
    const [copied, setCopied] = React.useState(false);

    const handleCopy = async () => {
      try {
        await navigator.clipboard.writeText(value);
        setCopied(true);
        onCopy?.();
        setTimeout(() => setCopied(false), 1500);
      } catch (err) {
        console.error("Failed to copy code: ", err);
      }
    };

    return (
      <button
        ref={ref}
        type="button"
        onClick={handleCopy}
        className={cn(
          "inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-white/[0.08] hover:bg-white/[0.15] text-neutral-300 text-[11px] transition-colors cursor-pointer focus:outline-hidden",
          className
        )}
        aria-label="Copy code snippet"
        {...props}
      >
        {copied ? (
          <>
            <Check size={12} className="text-emerald-400" />
            <span className="text-emerald-400 font-medium">Copied</span>
          </>
        ) : (
          <>
            <Copy size={12} strokeWidth={1.75} />
            <span>Copy</span>
          </>
        )}
      </button>
    );
  }
);
CodeBlockCopyButton.displayName = "CodeBlockCopyButton";

interface CodeBlockContentProps extends React.HTMLAttributes<HTMLPreElement> {
  children?: React.ReactNode;
  showLineNumbers?: boolean;
}

const CodeBlockContent = React.forwardRef<HTMLPreElement, CodeBlockContentProps>(
  ({ className, children, showLineNumbers = false, ...props }, ref) => {
    return (
      <pre
        ref={ref}
        className={cn(
          "p-4 overflow-x-auto whitespace-pre leading-relaxed text-neutral-300 selection:bg-emerald-500/30 selection:text-emerald-200",
          showLineNumbers && "pl-12",
          className
        )}
        {...props}
      >
        <code>{children}</code>
      </pre>
    );
  }
);
CodeBlockContent.displayName = "CodeBlockContent";

interface CodeBlockFooterProps extends React.HTMLAttributes<HTMLDivElement> {
  children?: React.ReactNode;
}

const CodeBlockFooter = React.forwardRef<HTMLDivElement, CodeBlockFooterProps>(
  ({ className, children, ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={cn(
          "flex items-center justify-between px-4 py-2 border-t border-white/[0.06] bg-white/[0.02] text-[10px] text-neutral-500 font-mono select-none",
          className
        )}
        {...props}
      >
        {children}
      </div>
    );
  }
);
CodeBlockFooter.displayName = "CodeBlockFooter";

export {
  CodeBlock,
  CodeBlockHeader,
  CodeBlockTitle,
  CodeBlockActions,
  CodeBlockCopyButton,
  CodeBlockContent,
  CodeBlockFooter,
};
