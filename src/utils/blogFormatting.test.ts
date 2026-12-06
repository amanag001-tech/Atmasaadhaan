import test from 'node:test';
import assert from 'node:assert/strict';
import {
  groupBlogLinesIntoBlocks,
  tokenizeRichInlineText,
} from './blogFormatting.js';

test('groupBlogLinesIntoBlocks groups consecutive bullets, numbered lists, headings, and paragraphs cleanly', () => {
  const blocks = groupBlogLinesIntoBlocks([
    'Opening paragraph about **auras** and energy fields.',
    '---',
    '## What Is an Aura?',
    '### Layers of the Aura',
    '1. **Physical Layer** – Relates to physical health.',
    '2. **Emotional Layer** – Reflects emotions.',
    '• **Red** – Passion and vitality.',
    '• **Green** – Healing and love.',
    '> Slow breathing steadies the mind.',
  ]);

  assert.deepEqual(
    blocks.map((b) => b.type),
    ['p', 'h2', 'h3', 'ol', 'ul', 'blockquote']
  );
  assert.equal(blocks[3].type, 'ol');
  if (blocks[3].type === 'ol') {
    assert.equal(blocks[3].items.length, 2);
  }
  assert.equal(blocks[4].type, 'ul');
  if (blocks[4].type === 'ul') {
    assert.equal(blocks[4].items.length, 2);
  }
});

test('tokenizeRichInlineText parses bold, highlighted, italic, and link tokens accurately', () => {
  const tokens = tokenizeRichInlineText(
    'Study **biofield science**, explore ==highlighted energy==, read *Prana* notes, and visit [AtmaSaadhaan](https://atmasaadhaan.com/).'
  );

  assert.deepEqual(tokens, [
    { type: 'text', text: 'Study ' },
    { type: 'bold', text: 'biofield science' },
    { type: 'text', text: ', explore ' },
    { type: 'highlight', text: 'highlighted energy' },
    { type: 'text', text: ', read ' },
    { type: 'italic', text: 'Prana' },
    { type: 'text', text: ' notes, and visit ' },
    { type: 'link', text: 'AtmaSaadhaan', url: 'https://atmasaadhaan.com/' },
    { type: 'text', text: '.' },
  ]);
});
