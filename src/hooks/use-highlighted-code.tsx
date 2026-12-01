import * as React from "react"
import { loadHighlighter } from "../lib/highlighter"

export function useHighlightedCode(
  value: string,
  language: string = "tsx",
  enabled: boolean = true
): React.ReactNode[][] {
  const code = value.endsWith("\n") ? value.slice(0, -1) : value
  const [loaded, setLoaded] = React.useState<{
    language: string
    highlighter: Awaited<ReturnType<typeof loadHighlighter>>
  } | null>(null)

  const highlighter = loaded?.language === language ? loaded.highlighter : null

  React.useEffect(() => {
    if (!enabled) return
    let cancelled = false

    loadHighlighter(language)
      .then((next) => {
        if (!cancelled && next) {
          setLoaded({ language, highlighter: next })
        }
      })
      .catch((err) => {
        console.warn("Failed to load syntax highlighter for", language, err)
      })

    return () => {
      cancelled = true
    }
  }, [language, enabled])

  return React.useMemo(() => {
    if (!highlighter) {
      // Fallback plain lines while shiki initializes or before entering viewport
      return code.split("\n").map((line) => [<span key={0}>{line || "\n"}</span>])
    }

    try {
      const result = highlighter.highlight(code)
      return result.lines
    } catch {
      return code.split("\n").map((line) => [<span key={0}>{line || "\n"}</span>])
    }
  }, [code, highlighter])
}
