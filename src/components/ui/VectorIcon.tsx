import React, { useEffect, useMemo, useState } from 'react';
import type { IconItem, LucideNode } from '../../types';
import {
  getCachedLucideNodesById,
  resolveLucideNodesById,
} from '../../engine/catalog';
import {
  parseSafeSvgMarkup,
  toReactSvgAttrName,
  toReactSvgTagName,
  type SafeSvgElementNode,
} from '../../engine/normalizer';

interface VectorIconProps {
  icon: IconItem;
  size: number;
  strokeWidth: number;
  strokeLinecap?: 'round' | 'butt' | 'square';
  color?: string;
}

function renderSafeSvgNodes(nodes: SafeSvgElementNode[], prefix = 'svg'): React.ReactNode[] {
  return nodes.map((node, index) => {
    const key = `${prefix}-${index}`;
    const reactProps: Record<string, string> = { key };
    for (const [attrName, attrValue] of Object.entries(node.attrs)) {
      reactProps[toReactSvgAttrName(attrName)] = attrValue;
    }
    const children = node.children.length > 0 ? renderSafeSvgNodes(node.children, key) : undefined;
    return React.createElement(toReactSvgTagName(node.tag), reactProps, children);
  });
}

function renderLucideNodes(nodes: LucideNode[]): React.ReactNode[] {
  return nodes.map(([tag, attrs], index) => {
    const reactProps: Record<string, string | number> = { key: index };
    for (const [attrName, attrValue] of Object.entries(attrs)) {
      if (attrName !== 'key') {
        reactProps[toReactSvgAttrName(attrName)] = attrValue;
      }
    }
    return React.createElement(tag, reactProps);
  });
}

/** Renders either a DOMParser-sanitized custom SVG tree or pre-generated Lucide SVG nodes. */
export const VectorIcon: React.FC<VectorIconProps> = ({
  icon,
  size,
  strokeWidth,
  strokeLinecap = 'round',
  color = 'currentColor',
}) => {
  const customNodes = useMemo(
    () => (icon.isCustom ? parseSafeSvgMarkup(icon.rawSvg) : []),
    [icon]
  );

  const inlineNodes = icon.isCustom ? undefined : (icon.nodes ?? getCachedLucideNodesById(icon.id));
  const [resolvedEntry, setResolvedEntry] = useState<{ id: string; nodes: LucideNode[] } | null>(
    null
  );

  useEffect(() => {
    if (icon.isCustom || inlineNodes) {
      return;
    }

    let cancelled = false;
    void resolveLucideNodesById(icon.id).then((nodes) => {
      if (!cancelled) {
        setResolvedEntry({ id: icon.id, nodes });
      }
    });
    return () => {
      cancelled = true;
    };
  }, [icon.id, icon.isCustom, inlineNodes]);

  const activeLucideNodes =
    inlineNodes ?? (resolvedEntry?.id === icon.id ? resolvedEntry.nodes : []);
  const isFilled = icon.isCustom && icon.fillMode === 'filled';

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill={isFilled ? 'currentColor' : 'none'}
      stroke={isFilled ? 'none' : color}
      strokeWidth={isFilled ? undefined : strokeWidth}
      strokeLinecap={strokeLinecap}
      strokeLinejoin="round"
    >
      {icon.isCustom ? renderSafeSvgNodes(customNodes) : renderLucideNodes(activeLucideNodes)}
    </svg>
  );
};
