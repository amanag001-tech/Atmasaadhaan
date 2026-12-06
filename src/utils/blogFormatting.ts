export type BlogRenderedBlock =
  | { type: 'h2'; text: string }
  | { type: 'h3'; text: string }
  | { type: 'ul'; items: string[] }
  | { type: 'ol'; items: string[] }
  | { type: 'blockquote'; text: string }
  | { type: 'hr' }
  | { type: 'p'; text: string };

export type RichInlineToken =
  | { type: 'text'; text: string }
  | { type: 'bold'; text: string }
  | { type: 'highlight'; text: string }
  | { type: 'italic'; text: string }
  | { type: 'link'; text: string; url: string };

function isSafeExternalUrl(rawUrl: string): boolean {
  try {
    const parsed = new URL(rawUrl.trim());
    return parsed.protocol === 'http:' || parsed.protocol === 'https:';
  } catch {
    return false;
  }
}

export function groupBlogLinesIntoBlocks(
  lines: string[]
): BlogRenderedBlock[] {
  const blocks: BlogRenderedBlock[] = [];
  let pendingUl: string[] | null = null;
  let pendingOl: string[] | null = null;

  const flushLists = () => {
    if (pendingUl && pendingUl.length > 0) {
      blocks.push({ type: 'ul', items: pendingUl });
      pendingUl = null;
    }
    if (pendingOl && pendingOl.length > 0) {
      blocks.push({ type: 'ol', items: pendingOl });
      pendingOl = null;
    }
  };

  for (const rawLine of lines) {
    const line = String(rawLine || '').trim();
    if (!line) continue;

    if (line === '---' || line === '***') {
      flushLists();
      const prev = blocks[blocks.length - 1];
      if (!prev || prev.type !== 'hr') {
        blocks.push({ type: 'hr' });
      }
      continue;
    }

    if (line.startsWith('## ')) {
      flushLists();
      if (blocks[blocks.length - 1]?.type === 'hr') {
        blocks.pop();
      }
      blocks.push({ type: 'h2', text: line.slice(3).trim() });
      continue;
    }

    if (line.startsWith('### ')) {
      flushLists();
      blocks.push({ type: 'h3', text: line.slice(4).trim() });
      continue;
    }

    if (line.startsWith('> ')) {
      flushLists();
      blocks.push({ type: 'blockquote', text: line.slice(2).trim() });
      continue;
    }

    const bulletMatch = line.match(/^(?:•|-|\*)\s+(.+)$/);
    if (bulletMatch) {
      if (pendingOl) {
        blocks.push({ type: 'ol', items: pendingOl });
        pendingOl = null;
      }
      if (!pendingUl) pendingUl = [];
      pendingUl.push(bulletMatch[1].trim());
      continue;
    }

    const orderedMatch = line.match(/^\d+\.\s+(.+)$/);
    if (orderedMatch) {
      if (pendingUl) {
        blocks.push({ type: 'ul', items: pendingUl });
        pendingUl = null;
      }
      if (!pendingOl) pendingOl = [];
      pendingOl.push(orderedMatch[1].trim());
      continue;
    }

    flushLists();
    blocks.push({ type: 'p', text: line });
  }

  flushLists();
  return blocks;
}

export function tokenizeRichInlineText(input: string): RichInlineToken[] {
  const text = String(input || '');
  if (!text) return [];

  const tokens: RichInlineToken[] = [];
  const pattern =
    /(\[([^\]\n]+)\]\((https?:\/\/[^\s)]+)\)|==([^=\n](?:.*?[^=\n])?)==|\*\*([^*\n](?:.*?[^*\n])?)\*\*|\*([^*\n](?:.*?[^*\n])?)\*)/g;

  let lastIndex = 0;
  let match: RegExpExecArray | null;

  while ((match = pattern.exec(text)) !== null) {
    if (match.index > lastIndex) {
      tokens.push({ type: 'text', text: text.slice(lastIndex, match.index) });
    }

    if (match[2] !== undefined && match[3] !== undefined) {
      const url = match[3].trim();
      const label = match[2].replace(/\*\*/g, '').replace(/==/g, '').trim();
      if (isSafeExternalUrl(url) && label) {
        tokens.push({ type: 'link', text: label, url });
      } else {
        tokens.push({ type: 'text', text: match[0] });
      }
    } else if (match[4] !== undefined) {
      tokens.push({ type: 'highlight', text: match[4] });
    } else if (match[5] !== undefined) {
      tokens.push({ type: 'bold', text: match[5] });
    } else if (match[6] !== undefined) {
      tokens.push({ type: 'italic', text: match[6] });
    }

    lastIndex = pattern.lastIndex;
  }

  if (lastIndex < text.length) {
    tokens.push({ type: 'text', text: text.slice(lastIndex) });
  }

  return tokens;
}
