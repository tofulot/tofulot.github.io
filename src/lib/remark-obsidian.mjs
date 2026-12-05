// Lets posts written in Obsidian render as they look in Obsidian:
//   [[Other note]] / [[Other note|label]]   -> link to /blog/other-note/
//   ![[photo.jpg]] / ![[photo.jpg|caption]] -> <img src="/attachments/photo.jpg">
//   ==highlighted==                          -> <mark>
//   > [!note] Title                          -> a margin note (<aside class="callout">)
import { visit, SKIP } from 'unist-util-visit';
import { slug } from 'github-slugger';

const IMAGE = /\.(png|jpe?g|gif|webp|avif|svg)$/i;
const TOKEN = /(!?)\[\[([^\]|#]+)(#[^\]|]*)?(?:\|([^\]]+))?\]\]|==([^=]+)==/g;

function splitText(value) {
  const out = [];
  let last = 0;
  for (const m of value.matchAll(TOKEN)) {
    if (m.index > last) out.push({ type: 'text', value: value.slice(last, m.index) });
    const [, bang, target, heading, label, highlight] = m;
    if (highlight !== undefined) {
      out.push({
        type: 'emphasis',
        data: { hName: 'mark' },
        children: [{ type: 'text', value: highlight }],
      });
    } else if (bang && IMAGE.test(target.trim())) {
      const file = target.trim();
      out.push({
        type: 'image',
        url: `/attachments/${encodeURI(file)}`,
        alt: label && !/^\d+(x\d+)?$/.test(label) ? label : '',
      });
    } else {
      const name = target.trim();
      const hash = heading ? `#${slug(heading.slice(1))}` : '';
      out.push({
        type: 'link',
        url: `/blog/${slug(name.split('/').pop())}/${hash}`,
        children: [{ type: 'text', value: (label ?? name).trim() }],
      });
    }
    last = m.index + m[0].length;
  }
  if (!out.length) return null;
  if (last < value.length) out.push({ type: 'text', value: value.slice(last) });
  return out;
}

export function remarkObsidian() {
  return (tree) => {
    visit(tree, 'text', (node, index, parent) => {
      if (!parent || index === undefined || parent.type === 'link') return;
      const parts = splitText(node.value);
      if (!parts) return;
      parent.children.splice(index, 1, ...parts);
      return [SKIP, index + parts.length];
    });

    visit(tree, 'blockquote', (node) => {
      const first = node.children[0];
      const lead = first?.type === 'paragraph' ? first.children[0] : null;
      if (!lead || lead.type !== 'text') return;
      const m = lead.value.match(/^\[!(\w+)\][+-]?[ \t]*([^\n]*)\n?/);
      if (!m) return;
      const kind = m[1].toLowerCase();
      lead.value = lead.value.slice(m[0].length);
      if (!lead.value) first.children.shift();
      if (!first.children.length) node.children.shift();
      const title = m[2].trim();
      if (title) {
        node.children.unshift({
          type: 'paragraph',
          data: { hProperties: { className: ['callout-title'] } },
          children: [{ type: 'text', value: title }],
        });
      }
      node.data = { hName: 'aside', hProperties: { className: ['callout', `callout-${kind}`] } };
    });
  };
}
